"use client";

interface IntroduceCardProps {
  onExplore?: () => void;
}

export function IntroduceCard({ onExplore }: IntroduceCardProps) {
  return (
    <div className="relative w-full max-w-[400px] sm:max-w-none sm:h-[309px] sm:w-[521px] shrink-0 rounded-[10px] border border-white/10 bg-[#080808]/60 backdrop-blur-[4px]">
      {/* Mobile responsive flow layout (< 640px) */}
      <div className="flex flex-col px-5 py-4 sm:hidden">
        {/* Top Greeting + Line + Online Pill */}
        <div className="flex items-center gap-2.5">
          <div className="h-[1.5px] w-4 shrink-0 overflow-hidden">
            <img
              src="/assets/line-2.svg"
              alt=""
              className="block h-full w-full"
            />
          </div>
          <p className="font-inter text-[14px] font-medium leading-[normal] text-[#818181] whitespace-nowrap">
            สวัสดีครับผมชื่อ
          </p>
          <div className="h-[1.5px] flex-1 overflow-hidden">
            <img
              src="/assets/line-1.svg"
              alt=""
              className="block h-full w-full"
            />
          </div>
          <div className="relative flex h-[17px] w-[55px] shrink-0 items-center rounded-[15.455px] border-[0.773px] border-[#55e05a] bg-[#55e05a]/20 pl-[5.4px]">
            <img
              src="/assets/online-dot.svg"
              alt=""
              className="block h-[7.73px] w-[7.73px] shrink-0"
            />
            <span className="ml-[6px] font-inter text-[9.27px] font-medium leading-[normal] tracking-[0.28px] text-[#d5fbd6] whitespace-nowrap">
              Online
            </span>
          </div>
        </div>

        {/* Left accent border + Identity stack */}
        <div className="mt-3 flex gap-4 pl-1">
          <div className="relative w-[1.5px] shrink-0 self-stretch bg-gradient-to-b from-[#999999] to-white" />
          <div className="flex flex-1 flex-col">
            <h1 className="font-inter text-[44px] font-bold italic leading-[1.1] tracking-[2.2px] text-white">
              Axercise
            </h1>
            <p className="mt-1 font-inter text-[20px] font-semibold leading-[normal] tracking-[1px] text-[#818181]">
              Tammadon Suksa
            </p>

            <div className="mt-5 flex flex-col gap-1">
              <p className="font-inter text-[14px] font-medium leading-[normal] text-[#818181]">
                Software Engineer
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-inter text-[14px] font-medium leading-[normal] text-[#818181]">
                  I’m currently studying at
                </p>
                <span className="inline-flex h-[24px] items-center gap-1.5 rounded-[12.5px] bg-[#303030] pl-1 pr-2">
                  <img
                    src="/assets/kmitl-logo.png"
                    alt="KMITL Logo"
                    className="block h-[18px] w-[18px] object-cover pointer-events-none"
                  />
                  <span className="font-inter text-[12px] font-semibold leading-[normal] text-white whitespace-nowrap">
                    IT KMITL
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onExplore}
                className="flex h-[34px] cursor-pointer items-center gap-3"
              >
                <span className="bg-gradient-to-r from-[#959595] from-[65.865%] to-[#2f2f2f] bg-clip-text font-inter text-[17px] font-bold leading-[normal] text-transparent whitespace-nowrap">
                  Explore
                </span>
                <span className="block h-[34px] w-[1.5px] bg-gradient-to-b from-[#6e6e6e] to-[#d4d4d4]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet exact Figma layout (>= 640px) */}
      <div className="hidden sm:block">
        {/* Top-left short horizontal accent line (Line 2) */}
        <div className="pointer-events-none absolute left-[26px] top-[22.5px] h-0 w-[27.019px]">
          <div className="absolute -top-[1px] left-0 right-0 h-[1.5px]">
            <img
              src="/assets/line-2.svg"
              alt=""
              className="block max-w-none h-full w-full"
            />
          </div>
        </div>

        {/* Left vertical gradient accent line (Line 3) */}
        <div className="pointer-events-none absolute left-[27.01px] top-[22px] flex h-[241.002px] w-0 items-center justify-center">
          <div className="-rotate-90 flex-none">
            <div className="relative h-0 w-[241.002px]">
              <div className="absolute -top-[1px] left-0 right-0 h-[1.5px]">
                <img
                  src="/assets/line-3.svg"
                  alt=""
                  className="block max-w-none h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Thai greeting */}
        <p className="absolute left-[71.01px] top-[9px] font-inter text-[18px] font-medium leading-[normal] text-[#818181] whitespace-nowrap">
          สวัสดีครับผมชื่อ
        </p>

        {/* Top horizontal gradient accent line (Line 1) */}
        <div className="pointer-events-none absolute left-[210.01px] top-[22px] h-0 w-[226px]">
          <div className="absolute -top-[1px] left-0 right-0 h-[1.5px]">
            <img
              src="/assets/line-1.svg"
              alt=""
              className="block max-w-none h-full w-full"
            />
          </div>
        </div>

        {/* Online Status Pill */}
        <div className="absolute left-[450px] top-[13px] h-[17px] w-[54.864px]">
          <div className="absolute inset-0 rounded-[15.455px] border-[0.773px] border-[#55e05a] bg-[#55e05a]/20" />
          <div className="absolute left-[5.41px] top-[4.64px] h-[7.727px] w-[7.727px]">
            <img
              src="/assets/online-dot.svg"
              alt=""
              className="block max-w-none h-full w-full"
            />
          </div>
          <span className="absolute left-[19.32px] top-[2.32px] font-inter text-[9.273px] font-medium leading-[normal] tracking-[0.2782px] text-[#d5fbd6] whitespace-nowrap">
            Online
          </span>
        </div>

        {/* Main Display Brand / Alias */}
        <h1 className="absolute left-[71.01px] top-[45px] font-inter text-[70px] font-bold italic leading-[normal] tracking-[3.5px] text-white whitespace-nowrap">
          Axercise
        </h1>

        {/* Full Name */}
        <p className="absolute left-[71.01px] top-[124px] font-inter text-[30px] font-semibold leading-[normal] tracking-[1.5px] text-[#818181] whitespace-nowrap">
          Tammadon Suksa
        </p>

        {/* Role */}
        <p className="absolute left-[71.01px] top-[196px] font-inter text-[18px] font-medium leading-[normal] text-[#818181] whitespace-nowrap">
          Software Engineer
        </p>

        {/* Currently Studying Line */}
        <p className="absolute left-[71.01px] top-[219px] font-inter text-[18px] font-medium leading-[normal] text-[#818181] whitespace-nowrap">
          {"I’m currently studying at "}
        </p>

        {/* IT KMITL Badge */}
        <div className="absolute left-[286.01px] top-[219px] h-[24.063px] w-[84px]">
          <div className="absolute inset-[1.01%_0_0_0] rounded-[12.537px] bg-[#303030]" />
          <div className="absolute left-[3.76px] top-[1.88px] h-[19.675px] w-[19.675px]">
            <img
              src="/assets/kmitl-logo.png"
              alt="KMITL Logo"
              className="block h-full w-full object-cover pointer-events-none"
            />
          </div>
          <span className="absolute left-[25.7px] top-[4.63px] font-inter text-[12.316px] font-semibold leading-[normal] text-white whitespace-nowrap">
            IT KMITL
          </span>
        </div>

        {/* Explore Button */}
        <button
          type="button"
          onClick={onExplore}
          className="absolute left-[417px] top-[253px] h-[38px] w-[84px] cursor-pointer text-left"
        >
          <span className="absolute left-0 top-[7px] bg-gradient-to-r from-[#959595] from-[65.865%] to-[#2f2f2f] bg-clip-text font-inter text-[19.2px] font-bold leading-[normal] text-transparent whitespace-nowrap">
            Explore
          </span>
          <span className="pointer-events-none absolute left-[84px] top-0 flex h-[38px] w-0 items-center justify-center">
            <span className="-rotate-90 flex-none">
              <span className="relative block h-0 w-[38px]">
                <span className="absolute -top-[0.5px] left-0 right-0 h-[1.5px]">
                  <img
                    src="/assets/line-4.svg"
                    alt=""
                    className="block max-w-none h-full w-full"
                  />
                </span>
              </span>
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
