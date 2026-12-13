export function MockupCharacter() {
  return (
    <div className="relative h-[373px] w-[280px] sm:h-[480px] sm:w-[360px] lg:h-[520px] lg:w-[390px] xl:h-[622px] xl:w-[466.5px] [@media(min-width:1024px)_and_(max-height:800px)]:h-[540px] [@media(min-width:1024px)_and_(max-height:800px)]:w-[405px] shrink-0 select-none pointer-events-none">
      {/* Ground Contact Shadow (Ellipse 2) */}
      <div className="absolute left-[27.44%] top-[88.75%] h-[8.36%] w-[45.02%]">
        <div className="absolute inset-[-19.23%_-4.76%]">
          <img
            src="/svg/decor/ellipse-shadow.svg"
            alt=""
            className="block max-w-none h-full w-full"
          />
        </div>
      </div>

      {/* Ambient Blurred Glow Behind Subject (Mockup_standupguy 2) */}
      <div className="absolute inset-0 blur-[15px]">
        <img
          src="/images/hero/mockup-standupguy.png"
          alt=""
          aria-hidden="true"
          className="block h-full w-full object-cover"
        />
      </div>

      {/* Crisp Foreground Subject (Mockup_standupguy 1) */}
      <div className="absolute inset-0">
        <img
          src="/images/hero/mockup-standupguy.png"
          alt="Tammadon Suksa portrait"
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
