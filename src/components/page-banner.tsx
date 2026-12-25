import Image from "next/image";

// Many eased stops over a long distance: no point where the black visibly ends and the photograph begins.
const blend = "linear-gradient(to bottom, transparent, rgb(0 0 0/0.02) 7%, rgb(0 0 0/0.06) 13%, rgb(0 0 0/0.13) 20%, rgb(0 0 0/0.24) 27%, rgb(0 0 0/0.38) 34%, rgb(0 0 0/0.54) 41%, rgb(0 0 0/0.7) 48%, rgb(0 0 0/0.83) 55%, rgb(0 0 0/0.93) 62%, black 72%)";

// Shorter than the screen, so the next section shows. Phones, upright tablets and sideways phones each get their own height.
export function PageBanner({ image, title, line }: { image: { src: string; alt: string }; title: string; line: string }) {
  return (
      <div className="relative h-[clamp(28rem,68svh,34rem)] sm:h-[clamp(26rem,66svh,38rem)] sm:portrait:h-[min(56svh,88vw)] [@media(max-height:500px)]:h-[max(17rem,calc(100svh-4.5rem))] bg-ink text-lime">
        <div className="absolute inset-x-0 bottom-0 h-[82%]" style={{ maskImage: blend }}>
          <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="object-cover object-[50%_60%]" />
        </div>
        <header className="wrap relative pt-[clamp(3.5rem,13svh,7.5rem)] [@media(max-height:500px)]:pt-8 text-center">
          <h1 className="text-balance font-display text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.12]">{title}</h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-balance text-[clamp(1.0625rem,0.75rem+0.9vw,1.5rem)] text-lime/80 [text-shadow:0_1px_3px_rgb(0_0_0/0.8)] md:max-w-none">{line}</p>
        </header>
      </div>
  );
}
