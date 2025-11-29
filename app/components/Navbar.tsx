"use client";
import Link from "next/link";

export default function Navbar() {
  return (
   <div className="wrapper">
  <nav className="py-6 flex justify-center text-white fixed top-0 left-0 right-0 z-[99999]">
    <div className="flex w-full max-w-5xl justify-between text-sm opacity-90">

      {/* Left Links */}
      <ul className="flex gap-8">
        <li>
          <Link
            href="#"
            className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                       after:bg-white after:transition-all after:duration-300 after:w-full after:translate-y-2 "
          >
            About Us
          </Link>
        </li>

        <li>
          <Link
            href="#"
            className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                       after:bg-white after:transition-all after:duration-300 after:w-full after:translate-y-2"
          >
            Tokenomics
          </Link>
        </li>
      </ul>

      {/* Right Links */}
      <ul className="flex gap-8">
        <li>
          <Link
            href="#"
            className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                       after:bg-white after:transition-all after:duration-300 after:w-full after:translate-y-2"
          >
            Roadmap
          </Link>
        </li>

        <li>
          <Link
            href="#"
            className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                       after:bg-white after:transition-all after:duration-300 after:w-full after:translate-y-2"
          >
            Community
          </Link>
        </li>
      </ul>

    </div>
  </nav>
</div>

  );
}
