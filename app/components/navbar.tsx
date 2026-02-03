"use client";

import Image from "next/image";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown, ArrowRight } from "lucide-react";
import logo from "@/public/logo-black.db1830e1 (1) 1.svg";

const navLinks = [
  "Ecosystem",
  "Programs",
  "Get Support",
  "Events",
  "Community",
  "News",
  "Resources",
];

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex  items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image src={logo} alt="Startup Base" width={150} height={40} />
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Language dropdown */}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900">
                EN
                <ChevronDown size={16} />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                sideOffset={8}
                className="min-w-[120px] rounded-md border border-gray-200 bg-white p-1 shadow-lg z-50"
              >
                {["EN", "RU", "UZ"].map((lang) => (
                  <DropdownMenu.Item
                    key={lang}
                    className="cursor-pointer rounded px-3 py-2 text-sm text-gray-700 outline-none hover:bg-gray-100 focus:bg-gray-100"
                    onSelect={() => console.log("Language:", lang)}
                  >
                    {lang}
                  </DropdownMenu.Item>
                ))}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>

          {/* Login button */}
          <Link
            href="#"
            className="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
          >
            Log in
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}