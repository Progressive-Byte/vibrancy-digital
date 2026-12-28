"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./brand";

/** Top of the sidebar: the brand and the way back to the first screen. */
export function NavHome() {
  const isHome = usePathname() === "/admin";
  return (
    <div className="vd-nav-home">
      <Logo />
      <Link
        className="nav__link"
        href="/admin"
        prefetch={false}
        aria-current={isHome ? "page" : undefined}
      >
        Home
      </Link>
    </div>
  );
}
