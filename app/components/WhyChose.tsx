"use client";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuMessageCircleMore } from "react-icons/lu";

export default function WhyChose() {
  return (
    <section className="w-full min-h-screen py-5 flex items-center justify-center text-white bg-[rgba(4,0,17,1)]">
      <div className="wrapper w-full">
        <div className="grid grid-cols-12 gap-4">

          {/* 1st Card: col-span-9, row-span-2 */}
          <div className="relative z-30 col-span-12 lg:col-span-9 lg:row-span-2 rounded-[20px]">
            <div className="absolute -z-10 -bottom-20 left-0 bg-[linear-gradient(23.14deg,#F7A03D_21.52%,#DCBA25_114.07%)] h-36 w-36 blur-[100px]">
              {/* <Image
                src="/why-chose-bg.webp"
                alt="coin"
                width={420}
                height={420}
                className="relative z-10 drop-shadow-2xl"
              /> */}
            </div>
            <div className="flex flex-col gap-2 bg-[linear-gradient(90deg,#F7F032_0%,#E9C45D_34%,#E1CE6F_50.01%,#F2CF1E_100%)] pt-[40px] px-[30px] lg:pt-[70px] lg:px-[70px] pb-[30px] lg:pb-[47px] rounded-t-[20px]">
              <h2 className="text-[#0A1A14] font-bold text-[36px] leading-[44px] lg:text-[59px] lg:leading-[72px] font-urbanist w-full max-w-[663px]">
                Why Choose Dual Hyper Rewards?
              </h2>
            </div>
            <div className="h-2 bg-white"></div>
            <div className="bg-[#2F250E] rounded-b-[20px] pt-[20px] px-[30px] lg:pt-[30px] lg:px-[70px] pb-[60px] lg:pb-[100px]">
              <p className="text-[18px] leading-6 lg:text-[21px] lg:leading-7 font-urbanist text-white/50 w-full max-w-[663px]">
                $DUREW is engineered with cutting-edge features to redefine your blockchain experience
              </p>
              
              <div
                className="pt-[1px] mt-[22px] rounded-full w-fit"
                style={{
                  background: "linear-gradient(22.5deg, #FFF60000 13.76%, #FFFF00 94.57%)",
                  boxShadow: "inset 0px 1px 0px 0px #FFFFFF99",
                }}
              >
                <button
                  className="
                    px-[40px] lg:px-[74px] flex items-center w-full justify-center gap-x-2 py-3
                    bg-white text-black rounded-full shadow-xl
                    hover:bg-transparent hover:text-white
                    border-[3px] border-transparent
                    "
                  style={{
                    backgroundClip: "padding-box",
                  }}
                >
                  Buy Now <LuArrowUpRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* 2nd Card: Tablet - col-span-6, Desktop - col-span-3 col-start-10 */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-10 row-span-1 h-full rounded-[20px] flex p-6 flex-col first-of-bg bg-cover bg-center">
            <div className="flex w-full justify-between gap-2">
              <h5 className="relative pb-0 text-sm leading-[21px] font-urbanist font-normal text-white after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                     after:bg-white after:transition-all after:duration-300 after:w-[40%]">
                First-of-its-kind on BSC
              </h5>
              <Link href="" className="p-2.5 bg-white rounded-full">
                <LuMessageCircleMore size={24} className="text-[#0A1A14]" />
              </Link>
            </div>
            <h6 className="text-[22px] leading-[28px] lg:text-[26px] lg:leading-[34px] font-bold font-urbanist mt-6 lg:mt-10 flex">
              Pioneering the Double Rewards mechanism.
            </h6>
          </div>

          {/* 3rd Card: Tablet - col-span-6, Desktop - col-span-3 col-start-10 row-start-2 */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-10 lg:row-start-2 row-span-1 h-full rounded-[20px] flex p-6 flex-col first-of-bg bg-cover bg-center">
            <div className="flex w-full justify-between gap-2">
              <h5 className="relative pb-0 text-sm leading-[21px] font-urbanist font-normal text-white after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                     after:bg-white after:transition-all after:duration-300 after:w-[40%]">
                Effortless Earnings
              </h5>
              <Link href="" className="p-2.5 bg-white rounded-full">
                <LuMessageCircleMore size={24} className="text-[#0A1A14]" />
              </Link>
            </div>
            <h6 className="text-[22px] leading-[28px] lg:text-[26px] lg:leading-[34px] font-bold font-urbanist mt-6 lg:mt-10 flex">
              Simply HOLD & watch your rewards accumulate in your wallet. No staking or claiming required!
            </h6>
          </div>

          {/* Coin Image - Hidden on tablet and mobile */}
          <div className="hidden lg:block col-span-6 relative col-start-1 row-start-4 h-full rounded-[20px] flex p-6 flex-col">
            <Image
              src="/coin2.webp"
              alt="coin"
              width={420}
              height={420}
              className="absolute drop-shadow-2xl top-[-150px] z-[150] right-20"
            />
          </div>

          {/* 4th Card: Tablet - col-span-6, Desktop - col-span-3 col-start-7 row-start-4 */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-7 lg:row-start-4 row-span-1 h-full rounded-[20px] flex p-6 flex-col first-of-bg bg-cover bg-center">
            <div className="flex w-full justify-between gap-2">
              <h5 className="relative pb-0 text-sm leading-[21px] font-urbanist font-normal text-white after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                     after:bg-white after:transition-all after:duration-300 after:w-[40%]">
                Bullish Potential
              </h5>
              <Link href="" className="p-2.5 bg-white rounded-full">
                <LuMessageCircleMore size={24} className="text-[#0A1A14]" />
              </Link>
            </div>
            <h6 className="text-[22px] leading-[28px] lg:text-[26px] lg:leading-[34px] font-bold font-urbanist mt-6 lg:mt-10 flex">
              A game-changing opportunity for early adopters.
            </h6>
          </div>

          {/* 5th Card: Tablet - col-span-6, Desktop - col-span-3 col-start-10 row-start-4 */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-10 lg:row-start-4 row-span-1 h-full rounded-[20px] flex p-6 flex-col first-of-bg bg-cover bg-center">
            <div className="flex w-full justify-between gap-2">
              <h5 className="relative pb-0 text-sm leading-[21px] font-urbanist font-normal text-white after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                     after:bg-white after:transition-all after:duration-300 after:w-[40%]">
                Sustainable & Transparent
              </h5>
              <Link href="" className="p-2.5 bg-white rounded-full">
                <LuMessageCircleMore size={24} className="text-[#0A1A14]" />
              </Link>
            </div>
            <h6 className="text-[22px] leading-[28px] lg:text-[26px] lg:leading-[34px] font-bold font-urbanist mt-6 lg:mt-10 flex">
              Built with strong tokenomics for long-term growth.
            </h6>
          </div>

        </div>
      </div>
    </section>
  );
}