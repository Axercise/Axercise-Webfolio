import Link from "next/link";

export function AxerciseLogo() {
  return (
    <Link
      href="/"
      aria-label="Axercise Home"
      className="relative block h-[33px] w-[113.667px] shrink-0 font-outfit font-bold leading-[normal] whitespace-nowrap select-none"
    >
      <span className="absolute left-0 top-0 text-[24.444px] text-white">
        A
      </span>
      <span className="logo-outline-plus absolute left-[18.33px] top-[4.89px] text-[19.556px]">
        +
      </span>
      <span className="absolute left-[31.78px] top-0 text-[24.444px] text-white">
        er
      </span>
      <span className="logo-outline-cise absolute left-[59.89px] top-[2.44px] text-[20.533px] tracking-[2.0533px]">
        cise
      </span>
    </Link>
  );
}
