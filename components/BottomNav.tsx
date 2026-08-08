"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, TrendingUp, User } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Home", icon: Home, hash: "" },
  { href: "/dashboard#journey", label: "Journey", icon: TrendingUp, hash: "journey" },
  { href: "/dashboard#profile", label: "Profile", icon: User, hash: "profile" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    function syncHash() {
      setHash(window.location.hash.replace("#", ""));
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/90 backdrop-blur-md"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-md items-stretch justify-around">
        {items.map(({ href, label, icon: Icon, hash: targetHash }) => {
          const isActive = pathname === "/dashboard" && hash === targetHash;
          return (
            <Link
              key={label}
              href={href}
              className="focus-ring flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted transition-colors hover:text-foreground"
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={2} className={isActive ? "text-accent" : ""} />
              <span className={isActive ? "text-accent" : ""}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
