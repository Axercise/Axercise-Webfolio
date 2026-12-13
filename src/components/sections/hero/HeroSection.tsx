"use client";

import { IntroduceCard } from "./IntroduceCard";
import { MockupCharacter } from "./MockupCharacter";
import { Navbar } from "@/components/layout/Navbar";

export function HeroSection() {
  const handleScrollDown = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-dvh w-full overflow-hidden bg-[#191919]"
    >
      {/* Top Navbar */}
      <Navbar />

      {/* Minecraft Architectural Wireframe Background */}
      <div className="pointer-events-none absolute left-1/2 top-[68px] sm:top-[79px] z-0 aspect-[1442/806.2] w-[max(100vw,1442px)] -translate-x-1/2 -ml-[0.5px] select-none">
        <img
          src="/svg/backgrounds/minecraft-background.svg"
          alt=""
          className="block max-w-none h-full w-full"
        />
      </div>

      {/* Hero Foreground Content — Chatan-style fixed max-w stage with stepped breakpoints */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-6 px-5 pt-6 pb-20 lg:flex-row lg:items-start lg:gap-0 lg:px-10 lg:pt-10 lg:pb-0 xl:px-16 xl:pt-[56px] min-[1440px]:pl-[121px] min-[1440px]:pr-[154.5px] [@media(min-width:1024px)_and_(max-height:800px)]:pt-4">
        <div className="w-full flex justify-center sm:w-auto lg:mt-10 xl:mt-[72px] [@media(min-width:1024px)_and_(max-height:800px)]:mt-8">
          <IntroduceCard onExplore={handleScrollDown} />
        </div>

        <MockupCharacter />
      </div>

      {/* Bottom White Blur Fade */}
      <div className="pointer-events-none absolute left-1/2 bottom-[-220px] [@media(min-height:840px)]:bottom-[-137px] z-20 flex h-[425px] w-[max(130vw,1861px)] -translate-x-1/2 ml-[12.5px] items-center justify-center select-none">
        <div className="flex-none rotate-180 h-full w-full">
          <div className="relative h-full w-full">
            <div className="absolute inset-[-70.59%_-16.12%] [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]">
              <img
                src="/svg/backgrounds/bottom-blur-fade.svg"
                alt=""
                className="block max-w-none h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Chevron Button */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll down"
        className="absolute left-1/2 bottom-6 lg:bottom-[max(24px,calc(100dvh-746px))] z-30 flex h-[21px] w-[39px] -translate-x-1/2 -ml-[0.5px] cursor-pointer items-center justify-center"
      >
        <span className="animate-scroll-float flex h-full w-full items-center justify-center">
          <span className="flex-none rotate-180 h-full w-full">
            <img
              src="/svg/icons/scroll-down-chevron.svg"
              alt=""
              className="block max-w-none h-full w-full"
            />
          </span>
        </span>
      </button>
    </section>
  );
}
