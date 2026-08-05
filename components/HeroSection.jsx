import Image from "next/image";
import { HeroImg } from '../assets/index'


export default function HeroSection() {
  return (
    <section className="relative w-full h-[35vh] min-h-[280px] flex items-center justify-center bg-neutral-900 overflow-hidden pt-16">
      {/* Background Image using Next.js Image with fill */}
      <Image
        src={HeroImg} // Place hero-image.jpg in your public/ folder
        alt="Al Maghribi Perfumes"
        fill
        priority // Preloads the hero image for faster loading
        className="object-cover object-center opacity-90"
      />

      {/* Dark Gradient Overlay for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/30 to-transparent" />

      {/* Overlay Content */}
      <div className="relative z-10 text-center px-4 max-w-xl">
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-widest text-white uppercase mb-2">
          Al Maghribi
        </h1>
        <p className="text-xs sm:text-sm text-amber-200 font-medium tracking-widest uppercase">
          Signature Scents & Luxury Oud
        </p>
      </div>
    </section>
  );
}