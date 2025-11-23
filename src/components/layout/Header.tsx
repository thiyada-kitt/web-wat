"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { useState } from "react";

const navigationItems = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับวัด", href: "/about" },
  { label: "กิจกรรม", href: "/activities" },
  { label: "คำสอน", href: "/teachings" },
  { label: "ร่วมบุญ", href: "/donate" },
  { label: "ติดต่อ", href: "/contact" },
];

export const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-white shadow-[0px_4px_4px_#00000040]">
      <div className="flex items-center justify-between h-16 px-4 md:px-16 max-w-[1440px] mx-auto">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="font-bold text-[#38332e] text-base font-['Inter'] tracking-[0] leading-[normal] flex items-center gap-2.5">
            <div className="relative w-10 h-10 bg-[#f9b11f] rounded-[20px] flex items-center justify-center">
              <span className="font-bold text-white text-xl font-['Inter'] tracking-[0] leading-[normal]">
                วัด
              </span>
            </div>
            วัดอยู่ดีบำรุงธรรม
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-4">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              asChild
              className={`h-auto p-0 font-bold text-base font-['Inter'] tracking-[0] leading-[normal] hover:bg-transparent hover:text-[#38332e] ${
                pathname === item.href ? "text-[#f9b11f]" : "text-[#7c736a]"
              }`}
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center">
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded-md text-[#38332e]"
          >
            {open ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu overlay */}
        {open && (
          <div className="absolute left-0 right-0 top-16 z-40 bg-white shadow-md md:hidden">
            <div className="flex flex-col p-4 gap-2">
              {navigationItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 px-2 rounded font-bold text-base ${
                    pathname === item.href ? "text-[#f9b11f]" : "text-[#38332e]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
