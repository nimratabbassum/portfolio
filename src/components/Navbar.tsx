"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex flex-col items-center bg-gray-900 text-white p-4">
      {/* Top Row */}
      <div className="flex items-center justify-between w-full">
        {/* Left: Pic */}
        <div className="flex items-center gap-2">
          <Image
            src="/profile.jpg"
            alt="Profile"
            width={50}
            height={50}
            className="rounded-full"
          />
        </div>

        {/* Center: Name */}
        <div className="text-xl font-bold">Nimra Tabbassum</div>

        {/* Right: Links */}
        <ul className="flex gap-6 text-sm">
          <li><Link href="/about">About</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>

      {/* Detail under Name */}
      <p className="mt-2 text-sm text-gray-300">
        AI Developer | Web Automation Expert
      </p>
    </nav>
  );
}
