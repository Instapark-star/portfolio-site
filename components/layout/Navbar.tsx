"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex justify-center gap-6 py-6 bg-neutral-900 text-white shadow-md"
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="hover:text-neutral-400 transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </motion.nav>
  );
}
