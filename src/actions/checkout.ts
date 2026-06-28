"use server";

import { z } from "zod";
import { connectDB } from "@/lib/db";
import { Order } from "@/models/Order";
import { Customer } from "@/models/Customer";
import { Coupon } from "@/models/Coupon";

// Kept in sync with the storefront cart (store/cart.ts).
const GIFT_WRAP_PRICE = 750;

const itemSchema = z.object({
  productId: z.string(),
  slug: z.string(),
  name: z.string(),
  image: z.string().default(""),
  price: z.number(),
  variantId: z.string().default(""),
  variantLabel: z.string().default(""),
  quantity: z.number().int().min(1),
});

const schema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  address: z.string().min(4),
  city: z.string().min(2),
  postalCode: z.string().min(3),
  country: z.string().min(2),
  phone: z.string().min(6),
  shipping: z.enum(["standard", "express"]),
  items: z.array(itemSchema).min(1, "Your bag is empty."),
  giftWrap: z.boolean().default(false),
  couponCode: z.string().nullable().optional(),
});

const SHIPPING = { standard: 0, express: 1500 };
const TAX_RATE = 0; // taxes shown inclusive on the storefront

export interface CheckoutResult {
  ok: boolean;
  orderNumber?: string;
  message: string;
}

function makeOrderNumber() {
  return `ALK-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;
}

export async function placeOrder(input: unknown): Promise<CheckoutResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please complete all fields." };
  }
  const data = parsed.data;

  await connectDB();

  // Recompute money server-side — never trust client totals.
  const subtotal = data.items.reduce((s, i) => s + i.price * i.quantity, 0);

  let discount = 0;
  let couponCode: string | null = null;
  if (data.couponCode) {
    const coupon = await Coupon.findOne({ code: data.couponCode.toUpperCase(), isActive: true });
    const valid =
      coupon &&
      (!coupon.expiresAt || new Date(coupon.expiresAt) >= new Date()) &&
      (!coupon.usageLimit || coupon.usedCount < coupon.usageLimit) &&
      (!coupon.minPurchase || subtotal >= coupon.minPurchase);
    if (valid) {
      discount =
        coupon!.type === "percentage"
          ? Math.round((subtotal * coupon!.value) / 100)
          : Math.min(coupon!.value, subtotal);
      couponCode = coupon!.code;
      await Coupon.updateOne({ _id: coupon!._id }, { $inc: { usedCount: 1 } });
    }
  }

  const shipping = SHIPPING[data.shipping] ?? 0;
  const giftWrap = data.giftWrap ? GIFT_WRAP_PRICE : 0;
  const tax = Math.round((subtotal - discount) * TAX_RATE);
  const total = subtotal - discount + shipping + giftWrap + tax;

  // Upsert the customer and update lifetime metrics.
  const name = `${data.firstName} ${data.lastName}`.trim();
  const customer = await Customer.findOneAndUpdate(
    { email: data.email.toLowerCase() },
    {
      $set: { name, phone: data.phone, lastOrderAt: new Date() },
      $inc: { ordersCount: 1, totalSpent: total },
    },
    { upsert: true, new: true },
  );

  const orderNumber = makeOrderNumber();
  await Order.create({
    orderNumber,
    customer: customer?._id,
    email: data.email.toLowerCase(),
    shippingAddress: {
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      city: data.city,
      postalCode: data.postalCode,
      country: data.country,
      phone: data.phone,
    },
    items: data.items,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    couponCode,
    giftWrap: data.giftWrap,
    paymentStatus: "paid", // demo checkout takes no real payment
    status: "processing",
  });

  return { ok: true, orderNumber, message: "Order placed successfully." };
}
