import { AxerciseLogo } from "./AxerciseLogo";

const NAV_LINKS = [
  { label: "Project", href: "#project" },
  { label: "Contact", href: "#contact" },
  { label: "Skills", href: "#skills" },
] as const;

export function Navbar() {
  return (
    <header className="relative z-20 h-[68px] sm:h-[79px] w-full rounded-bl-[20px] rounded-br-[20px] bg-transparent drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5 sm:px-[30px] py-4 sm:py-[20px]">
        <AxerciseLogo />

        <nav
          aria-label="Primary Navigation"
          className="flex h-[42px] w-auto gap-5 sm:w-[321px] sm:gap-0 shrink-0 items-center justify-between p-1 sm:p-[10px] font-inter text-[15px] sm:text-[18px] font-semibold leading-[normal] text-[#d5d5d5]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="shrink-0 transition-colors duration-150 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
