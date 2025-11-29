"use client";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuMessageCircleMore } from "react-icons/lu";

export default function Footer() {
  return (
    <footer className="bg-[#363003] relative">
      <div className="wrapper py-6 sm:py-8 lg:py-[46px] flex flex-col gap-6 sm:gap-8 lg:gap-[30px] px-4 sm:px-6 lg:px-8">
        {/* Top Section - Social Links and Navigation */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-0 justify-between items-center">
          {/* Social Links */}
          <div className="flex gap-2 sm:gap-3 lg:gap-1 items-center order-2 lg:order-1">
            <Link
              href="#"
              className="p-2 sm:p-3 flex items-center justify-center rounded-full bg-[#574612] hover:bg-[#6a551a] transition-colors"
            >
              <svg
                width="17"
                height="18"
                viewBox="0 0 17 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[17px] lg:h-[18px]"
              >
                <mask
                  id="mask0_1_61"
                  style={{ maskType: "luminance" }}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="17"
                  height="18"
                >
                  <path d="M17 0H0V17.3825H17V0Z" fill="white" />
                </mask>
                <g mask="url(#mask0_1_61)">
                  <path
                    d="M10.1173 7.35652L16.4459 0H14.9463L9.45111 6.38757L5.06215 0H0L6.63697 9.65913L0 17.3736H1.49977L7.30279 10.6281L11.9379 17.3736H17L10.1169 7.35652H10.1173ZM8.06317 9.74423L7.39071 8.7824L2.04016 1.129H4.34371L8.66167 7.30554L9.33413 8.26737L14.947 16.2959H12.6434L8.06317 9.7446V9.74423Z"
                    fill="white"
                  />
                </g>
              </svg>
            </Link>
            <Link
              href="#"
              className="p-2 sm:px-3 sm:py-[13px] flex items-center justify-center rounded-full bg-[linear-gradient(244.99deg,#FAB52C_15.7%,#E7C417_100%)] hover:opacity-90 transition-opacity"
            >
              <svg
                width="22"
                height="19"
                viewBox="0 0 22 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-4 sm:w-6 sm:h-5 lg:w-[22px] lg:h-[19px]"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M1.46289 8.17938C7.17518 5.49804 10.9843 3.73034 12.8902 2.87627C18.3319 0.437736 19.4626 0.0141366 20.1996 0.000149138C20.3617 -0.00292726 20.7241 0.0403535 20.9589 0.245594C21.1571 0.418895 21.2117 0.653001 21.2378 0.817309C21.2639 0.981618 21.2964 1.35592 21.2705 1.64838C20.9757 4.98655 19.6997 13.0874 19.0505 16.8262C18.7759 18.4082 18.235 18.9387 17.7114 18.9906C16.5735 19.1034 15.7094 18.1804 14.6073 17.402C12.8827 16.184 11.9084 15.4259 10.2344 14.2373C8.29977 12.8638 9.5539 12.1089 10.6564 10.8751C10.945 10.5522 15.9586 5.63905 16.0557 5.19335C16.0678 5.13761 16.0791 4.92982 15.9645 4.82011C15.8499 4.71039 15.6808 4.74791 15.5588 4.77775C15.3858 4.82004 12.6307 6.78196 7.29358 10.6635C6.51156 11.242 5.80323 11.5239 5.16859 11.5091C4.46896 11.4929 3.12313 11.0829 2.12265 10.7326C0.895526 10.3028 -0.0797712 10.0756 0.00515528 9.34573C0.0493902 8.96558 0.535301 8.57679 1.46289 8.17938Z"
                  fill="white"
                />
              </svg>
            </Link>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 order-1 lg:order-2">
            <li>
              <Link
                href="#"
                className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Tokenomics
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Roadmap
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-sm leading-7 font-normal font-urbanist text-white relative pb-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Community
              </Link>
            </li>
          </ul>
          
          <div className="hidden lg:block order-3"></div>
        </div>

        {/* Divider */}
        <div className="h-0.5 w-full bg-[#FFFFFF1A]"></div>

        {/* Bottom Section - Policies and Copyright */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 justify-between items-center">
          {/* Policy Links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-12 items-center order-2 lg:order-1">
            <Link
              href="#"
              className="flex items-center justify-center text-sm sm:text-base leading-7 text-white font-urbanist font-normal hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="flex items-center justify-center text-sm sm:text-base leading-7 text-white font-urbanist font-normal hover:text-gray-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>

          {/* Copyright */}
          <p className="flex items-center justify-center text-sm sm:text-base leading-7 text-white font-urbanist font-normal text-center order-1 lg:order-2 mb-4 lg:mb-0">
            Copyright 2025 © Dual Hyper Rewards | All Rights Reserved
          </p>
          
          <div className="hidden lg:block order-3"></div>
        </div>
      </div>

      {/* Floating Coin Image */}
      <div className="absolute hidden md:block sm:-top-24 lg:-top-[150px] z-[150] right-0">
        <Image
          src="/coin2.webp"
          alt="coin"
          width={420}
          height={420}
          className="drop-shadow-2xl w-32 h-32 sm:w-40 sm:h-40 lg:w-[420px] lg:h-[420px]"
        />
      </div>
    </footer>
  );
}