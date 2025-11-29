"use client";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuMessageCircleMore } from "react-icons/lu";

export default function RoadMap() {
  const phases = [
    {
      title: "Phase 1",
      bg: "bg-[#2F230E]",
      border: "border-2 border-[#796D25]",
      shadow: "",
      after: "",
      points: [
        "Launch website",
        "Build up community",
        "$DUREW Fair Launch",
        "Onboarding KOLS / Partners",
      ],
    },
    {
      title: "Phase 2",
      bg: "bg-[linear-gradient(244.99deg,#FAE52C_15.7%,#E77C17_100%)] text-[#000000]",
      border: "border-3 border-[#FFE500]",
      shadow: "drop-shadow-[0px_44px_38px_#000000C9]",
      after:
        "after:absolute z-[30] after:left-1/2 after:-translate-x-1/2 after:bottom-[-7px] after:w-full after:max-w-[80%] after:h-[7px] after:bg-[#B19C2F] after:rounded-b-2xl after:content-['']",
      points: [
        "Early Staking",
        "Establish $DUREW core",
        "infrastructure",
        "Kickstart marketplace development",
        "Lay the groundwork for decentralization through $DUREW token integration.",
      ],
    },
    {
      title: "Phase 3",
      bg: "bg-[#2F230E] text-white",
      border: "border-2 border-[#796D25]",
      shadow: "",
      after: "",
      points: [
        "Implement revenue sharing models.",
        "Expand AIaaS offerings",
        "Engage in charitable endeavors through dedicated AI resources.",
      ],
    },
  ];

  return (
    <section className="w-full relative py-12 sm:py-16 lg:py-[92px] text-white bg-[rgba(4,0,17,1)]">
      <div className="wrapper px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-[62px] text-left leading-[1.2] sm:leading-[60px] lg:leading-[72px] font-bold font-urbanist mb-8 sm:mb-12 lg:mb-20">
          Our Roadmap
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start w-full max-w-full lg:max-w-[1100px] mx-auto gap-6 lg:gap-8 mt-8 lg:mt-10">
          {phases.map((phase, index) => (
            <div
              key={index}
              className={`relative z-50 p-6 sm:p-8 lg:p-10 h-fit rounded-2xl ${phase.bg} ${phase.border} ${phase.shadow} ${phase.after} ${
                // Remove special effects on mobile for better performance
                index === 1 ? "lg:transform lg:-translate-y-4" : ""
              }`}
            >
              <h3 className="text-2xl sm:text-2xl lg:text-[29px] leading-8 lg:leading-9 font-semibold mb-4 lg:mb-4 font-urbanist">
                {phase.title}
              </h3>

              <ul className="space-y-2 lg:space-y-2 text-base sm:text-lg lg:text-[19px] leading-6 lg:leading-7 font-urbanist ms-2 lg:ms-3">
                {phase.points.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-2 lg:mr-2 flex-shrink-0">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom background section */}
      <div className="w-full h-32 sm:h-40 lg:h-[228px] bg-[#362103] absolute left-0 bottom-0 right-0 -z-10"></div>
    </section>
  );
}