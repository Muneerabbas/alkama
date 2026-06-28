"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { AnnouncementBar } from "./announcement-bar";
import { MegaMenu } from "./mega-menu";
import { MobileNav } from "./mobile-nav";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/use-hydrated";

export function Header({ announcements }: { announcements?: string[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const open = useUI((s) => s.open);
  const cartCount = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const hydrated = useHydrated();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setActiveMenu(null), [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <AnnouncementBar messages={announcements} />
      <div
        onMouseLeave={() => setActiveMenu(null)}
        className={cn(
          "relative border-b transition-colors duration-500",
          scrolled
            ? "border-border bg-background/85 backdrop-blur-xl"
            : "border-transparent bg-background",
        )}
      >
        <div className="container-luxe flex h-20 items-center justify-between gap-6">
          {/* Left — desktop nav */}
          <nav className="hidden flex-1 items-center gap-8 lg:flex">
            {mainNav.map((item) => (
              <div
                key={item.label}
                onMouseEnter={() => setActiveMenu(item.label)}
                className="py-2"
              >
                <Link
                  href={item.href}
                  className={cn(
                    "link-underline text-[0.7rem] font-medium uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:text-foreground",
                    activeMenu === item.label && "text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => open("menu")}
            className="grid h-11 w-11 place-items-center lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.4} />
          </button>

          {/* Center — logo */}
          <div className="flex flex-1 justify-center lg:flex-none">
            <Logo />
          </div>

          {/* Right — actions */}
          <div className="flex flex-1 items-center justify-end gap-1">
            <ThemeToggle className="hidden sm:grid" />
            <button
              type="button"
              aria-label="Search"
              onClick={() => open("search")}
              className="grid h-11 w-11 place-items-center text-foreground/70 transition-colors hover:text-foreground"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => open("wishlist")}
              className="relative grid h-11 w-11 place-items-center text-foreground/70 transition-colors hover:text-foreground"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.4} />
              {hydrated && wishCount > 0 && <Badge>{wishCount}</Badge>}
            </button>
            <button
              type="button"
              aria-label="Cart"
              onClick={() => open("cart")}
              className="relative grid h-11 w-11 place-items-center text-foreground/70 transition-colors hover:text-foreground"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
              {hydrated && cartCount > 0 && <Badge>{cartCount}</Badge>}
            </button>
          </div>
        </div>

        {/* Mega menus */}
        {mainNav.map((item) => (
          <MegaMenu key={item.label} item={item} open={activeMenu === item.label} />
        ))}
      </div>

      <MobileNav />
    </header>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-medium text-white">
      {children}
    </span>
  );
}
