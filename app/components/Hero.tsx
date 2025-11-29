"use client";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuChevronRight } from "react-icons/lu";

export default function Hero() {
  return (
    <section className="relative mt-20 overflow-x-hidden w-full min-h-screen flex items-center justify-center text-white bg-[rgba(4,0,17,1)]">
      {/* Glow backgrounds */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 z-10 hidden sm:block">
        <svg
          width="93"
          height="93"
          viewBox="0 0 93 93"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
        >
          <path
            d="M46.5 10.542C50.9724 28.1707 64.8285 42.0273 82.457 46.5C64.8288 50.9726 50.9726 64.8288 46.5 82.457C42.0273 64.8285 28.1707 50.9724 10.542 46.5C28.171 42.0276 42.0276 28.171 46.5 10.542Z"
            stroke="white"
            strokeOpacity="0.1"
            strokeWidth="3"
          />
        </svg>
      </div>
      
      <div className="absolute right-4 bottom-4 sm:right-8 sm:bottom-8 lg:right-20 lg:bottom-20 z-10 hidden sm:block">
        <svg
          width="93"
          height="93"
          viewBox="0 0 93 93"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
        >
          <path
            d="M46.5 10.542C50.9724 28.1707 64.8285 42.0273 82.457 46.5C64.8288 50.9726 50.9726 64.8288 46.5 82.457C42.0273 64.8285 28.1707 50.9724 10.542 46.5C28.171 42.0276 42.0276 28.171 46.5 10.542Z"
            stroke="white"
            strokeOpacity="0.1"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Background glow effects */}
      <div className="absolute right-[10%] bottom-8 sm:right-[25%] lg:right-[38%] lg:bottom-16 z-10 hidden md:block">
        <svg
          width="93"
          height="93"
          viewBox="0 0 93 93"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
        >
          <path
            d="M46.5 10.542C50.9724 28.1707 64.8285 42.0273 82.457 46.5C64.8288 50.9726 50.9726 64.8288 46.5 82.457C42.0273 64.8285 28.1707 50.9724 10.542 46.5C28.171 42.0276 42.0276 28.171 46.5 10.542Z"
            stroke="white"
            strokeOpacity="0.1"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="absolute left-[5%] bottom-4 sm:left-[15%] lg:left-[25%] lg:bottom-10 z-10 hidden md:block">
        <svg
          width="93"
          height="93"
          viewBox="0 0 93 93"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24"
        >
          <path
            d="M46.5 10.542C50.9724 28.1707 64.8285 42.0273 82.457 46.5C64.8288 50.9726 50.9726 64.8288 46.5 82.457C42.0273 64.8285 28.1707 50.9724 10.542 46.5C28.171 42.0276 42.0276 28.171 46.5 10.542Z"
            stroke="white"
            strokeOpacity="0.1"
            strokeWidth="3"
          />
        </svg>
      </div>

      {/* Gradient backgrounds */}
      <div className="absolute right-4 bottom-4 w-40 h-60 sm:w-48 sm:h-72 lg:w-72 lg:h-[500px] rotate-45 bg-yellow-400/20 blur-3xl rounded-full"></div>
      <div className="absolute left-4 top-8 sm:left-8 sm:top-12 lg:left-10 lg:top-20 w-40 h-40 sm:w-48 sm:h-48 lg:w-72 lg:h-72 bg-purple-500/10 blur-3xl rounded-full"></div>

      {/* MAIN CONTENT */}
      <div className="relative wrapper z-50 flex flex-col lg:flex-row justify-between gap-8 lg:gap-4 items-center px-4 sm:px-6 lg:px-20 w-full max-w-7xl mx-auto">
        
        {/* Left Content */}
        <div className="w-full lg:max-w-[900px] order-2 lg:order-1 text-center lg:text-left mt-8 lg:mt-0">
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[107px] font-urbanist leading-[1.1] sm:leading-[80px] lg:leading-[100px] font-bold text-white"
            style={{
              WebkitTextStroke: "4px rgba(255, 255, 255, 0.1)",
              textShadow: `
                0 5px 10px rgba(0,0,0,0.3),
                0 10px 20px rgba(0,0,0,0.2),
                0 20px 40px rgba(199, 166, 19, 0.5)
              `,
            }}
          >
            Dual Hyper Rewards
          </h1>

          <p className="mt-6 sm:mt-8 lg:mt-[30px] text-lg sm:text-xl lg:text-[21px] leading-7 font-normal opacity-80">
            <span className="font-bold text-3xl sm:text-4xl lg:text-[49px] leading-7">$DUREW</span>
            <br />
            Earn Double Rewards Just by Holding!
          </p>

          <div
            className="pt-[1px] mt-6 sm:mt-8 lg:mt-[22px] rounded-full w-full sm:w-fit mx-auto lg:mx-0"
            style={{
              background: "linear-gradient(22.5deg, #FFF60000 13.76%, #FFFF00 94.57%)",
              boxShadow: "inset 0px 1px 0px 0px #FFFFFF99",
            }}
          >
            <button
              className="
                px-8 sm:px-16 lg:px-[74px] flex items-center w-full justify-center gap-x-2 
                py-3 sm:py-4 lg:py-3
                bg-white text-black rounded-full shadow-xl
                hover:bg-transparent hover:text-white transition-all duration-300
                border-[3px] border-transparent
                text-base sm:text-lg lg:text-base
              "
              style={{
                backgroundClip: "padding-box",
              }}
            >
              Buy Now <LuArrowUpRight size={20} />
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full lg:max-w-56 flex flex-col order-1 lg:order-2 text-center lg:text-left">
          <h3 className="font-semibold text-sm sm:text-base lg:text-[15px] leading-[21px] font-urbanist mb-3 lg:mb-[9px] text-[#E9E02A]">
            OUR VISION
          </h3>
          <p className="text-base sm:text-lg lg:text-[19px] leading-6 sm:leading-7 lg:leading-[21px] font-urbanist text-white">
            Welcome to the first-ever Double Rewards token on BSC, designed to
            maximize passive income for holders. With our innovative reward
            system, you earn two different reward tokens simultaneously—
            automatically!
          </p>

          <Link
            href="#"
            className="flex gap-2 items-center justify-center lg:justify-start mt-4 lg:mt-5 font-urbanist text-base lg:text-sm hover:text-[#E9E02A] transition-colors"
          >
            Chart <LuChevronRight size={20} />
          </Link>

          <div className="flex gap-2 sm:gap-3 lg:gap-1 items-center justify-center lg:justify-start mt-8 lg:mt-[100px]">
            <Link
              href="#"
              className="p-4 sm:p-5 lg:p-6 flex items-center justify-center rounded-full bg-[#574612] hover:bg-[#6a551a] transition-colors"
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
              className="p-4 sm:p-5 lg:px-6 lg:py-[25px] flex items-center justify-center rounded-full bg-[linear-gradient(244.99deg,#FAB52C_15.7%,#E7C417_100%)] hover:opacity-90 transition-opacity"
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
        </div>
      </div>

      {/* Coin Centered */}
      <div className="absolute top-20 sm:top-24 lg:top-14 inset-0 flex items-center justify-center pointer-events-none order-3">
        <div
          className="absolute w-full h-full max-w-[300px] max-h-[300px] sm:max-w-[400px] sm:max-h-[400px] lg:max-w-[700px] lg:max-h-[700px] rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(199, 166, 19, 0.16) 21.98%, rgba(10, 26, 20, 0) 100%)",
          }}
        ></div>
        <Image
          src="/coin.webp"
          alt="coin"
          width={420}
          height={420}
          className="relative z-10 drop-shadow-2xl w-48 h-48 sm:w-64 sm:h-64 lg:w-[420px] lg:h-[420px]"
          priority
        />
      </div>

      {/* Bottom decorative SVG */}
      <div className="absolute bottom-0 right-4 sm:right-8 lg:right-20 opacity-60 hidden sm:block">
        <svg
          width="177"
          height="177"
          viewBox="0 0 177 177"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-24 h-24 sm:w-32 sm:h-32 lg:w-44 lg:h-44"
        >
          <path
            style={{ mixBlendMode: "color-dodge" }}
            d="M172.643 112.789C186.28 66.0968 159.482 17.1907 112.789 3.55448C66.0968 -10.0817 17.1907 16.7158 3.55452 63.4084C-10.0817 110.101 16.7159 159.007 63.4085 172.643C110.101 186.28 159.007 159.482 172.643 112.789Z"
            fill="url(#paint0_radial_1_123)"
          />
          <defs>
            <radialGradient
              id="paint0_radial_1_123"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(88.0974 88.1367) scale(88.076)"
            >
              <stop stopColor="#A1FFC1" />
              <stop offset="0.01" stopColor="#A8F69B" />
              <stop offset="0.05" stopColor="#7EC88E" />
              <stop offset="0.1" stopColor="#639D70" />
              <stop offset="0.14" stopColor="#4B6977" />
              <stop offset="0.2" stopColor="#37573C" />
              <stop offset="0.26" stopColor="#26343B" />
              <stop offset="0.32" stopColor="#18251A" />
              <stop offset="0.4" stopColor="#0D1214" />
              <stop offset="0.49" stopColor="#050809" />
              <stop offset="0.63" stopColor="#010202" />
              <stop offset="1" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}