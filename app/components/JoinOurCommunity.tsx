"use client";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuMessageCircleMore } from "react-icons/lu";

export default function JoinOurCommunity() {
  return (
    <section className="w-full relative text-white bg-[#2F290E]">
      <div className="wrapper py-6 sm:py-8 lg:py-12">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-10 items-center justify-center sm:justify-start">
          {/* Image Section */}
          <div className="flex justify-center items-center order-2 sm:order-1">
            <Image
              src="/coin2.webp"
              alt="coin"
              width={420}
              height={420}
              className="w-32 h-32 sm:w-40 sm:h-40 lg:w-[182px] lg:h-[182px]"
            />
          </div>
          
          {/* Content Section */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left order-1 sm:order-2 flex-1 max-w-2xl">
            <h5 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold font-urbanist leading-[1.2] sm:leading-[60px] lg:leading-[72px] mb-4 sm:mb-6 lg:mb-0">
              Join Our Community Today!
            </h5>
            
            <div
              className="pt-[1px] rounded-full w-full sm:w-fit"
              style={{
                background: "linear-gradient(22.5deg, #FFF60000 13.76%, #FFFF00 94.57%)",
                boxShadow: "inset 0px 1px 0px 0px #FFFFFF99",
              }}
            >
              <button
                className="
                  px-8 sm:px-12 lg:px-[74px] flex items-center w-full justify-center gap-x-2 
                  py-3 sm:py-3 lg:py-3
                  text-black rounded-full shadow-xl
                  hover:opacity-90 transition-opacity duration-300
                  border-[3px] border-transparent
                  text-base sm:text-lg lg:text-base
                "
                style={{
                  background: "linear-gradient(90deg, #F7E332 0%, #E9D65D 34%, #E1CE6F 50.01%, #F2DD1E 100%)",
                  backgroundClip: "padding-box",
                }}
              >
                Buy Now <LuArrowUpRight size={20} className="text-black" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}