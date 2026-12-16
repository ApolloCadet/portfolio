"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";

type NavItemProps = {
  href: string;
  label: ReactNode;
  items?: { href: string; label: ReactNode }[];
  type?: boolean;
  last?: boolean;
};

export default function NavItem({ href, label, items, type = true, last = false }: NavItemProps) {
  const pathname = usePathname();
  const [hoverOpen, setHoverOpen] = useState(false);

  const isActive = pathname === href;
  const isChildActive = items?.some((child) => pathname.startsWith(child.href));

  // Expand if hovered or active
  const open = hoverOpen || isChildActive || isActive;

  if (type) {
    return (
      <li
        onMouseEnter={() => setHoverOpen(true)}
        onMouseLeave={() => setHoverOpen(false)}
        onFocus={() => setHoverOpen(true)}
        onBlur={() => setHoverOpen(false)}
        // style={{ height: "1em" }}
        className="relative list-none">
        <Link href={href} style={{ display: "block", width: "100%", height: "1em" }} className={`navLink ${isActive ? "active" : ""}`}>
          {last ? "└" : "├"} {label}
        </Link>

        {/* Keep the expandable area mounted */}
        <motion.div
          initial={false}
          animate={{
            height: open ? "auto" : 0,
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
          }}
          style={{
            display: "flex",
            alignItems: "flex-start",
            flexDirection: "column",
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="overflow-hidden navExpandableArea"
        >
          {items?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              style={{ lineHeight: "1em", display: "block", width: "100%" }}
              className={`navExpandableLink ${pathname === child.href ? "active" : ""}`}
              onFocus={() => setHoverOpen(true)}
              onBlur={() => setHoverOpen(false)}>
              {child.label}
            </Link>
          ))}
        </motion.div>
      </li>
    );
  }

  return (
    <li
      onMouseEnter={() => setHoverOpen(true)}
      onMouseLeave={() => setHoverOpen(false)}
      onFocus={() => setHoverOpen(true)}
      onBlur={() => setHoverOpen(false)}
      // style={{ height: "1em" }}
      className="relative list-none">
      <Link href={href} style={{ display: "block", width: "100%", height: "1em" }} className={`navLink ${isActive ? "active" : ""}`}>
        {label}
      </Link>

      {/* Keep the expandable area mounted */}
      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        style={{
          display: "flex",
          alignItems: "flex-start",
          flexDirection: "column",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden navExpandableArea"
      >
        {items?.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            style={{ lineHeight: "1em", display: "block", width: "100%" }}
            className={`navExpandableLink ${pathname === child.href ? "active" : ""}`}
            onFocus={() => setHoverOpen(true)}
            onBlur={() => setHoverOpen(false)}>
            {child.label}
          </Link>
        ))}
      </motion.div>
    </li>
  );
}
