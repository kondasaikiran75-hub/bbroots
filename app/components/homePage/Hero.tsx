import Image from "next/image";
import Link from "next/link";
import logo from "../../Images/bbrootsLogo.png"
export default function Hero() {
  return (
    <section className="bg-[#FFF8EB]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-[#6B8E23]">
            Goodness from our Roots
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-[#123524] md:text-6xl">
            Pure. Natural.
            <br />
            Healthy Living.
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-8 text-gray-600">
            Discover wholesome goodness with BB Roots.
            Explore natural honey, traditional ghee,
            nutritious snacks, and everyday healthy essentials.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="rounded-full bg-[#123524] px-8 py-4 font-semibold text-white transition hover:bg-[#24543A]"
            >
              Shop Now
            </Link>

            <Link
              href="#about"
              className="rounded-full border-2 border-[#123524] px-8 py-4 font-semibold text-[#123524]"
            >
              Our Story
            </Link>
          </div>
        </div>

<div className="relative mx-auto h-[200px] w-[200px] md:h-[300px] md:w-[300px]">
  <Image
    src={logo}
    alt="BB Roots Logo"
    fill
    sizes="(max-width: 768px) 200px, 300px"
    className="object-contain"
  />
</div>
      </div>
    </section>
  );
}