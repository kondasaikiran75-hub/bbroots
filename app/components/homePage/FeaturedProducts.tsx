import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  return (
    <section className="bg-[#FFF8EB] px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-[#123524] md:text-4xl">
              Our Featured Products
            </h2>

            <p className="mt-3 text-gray-600">
              Discover goodness in every product
            </p>
          </div>

          <Link
            href="/shop"
            className="font-semibold text-[#123524] hover:underline"
          >
            View All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative h-64 bg-[#F3F0E8]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-5"
                />
              </div>

              <div className="p-6">
                <p className="mb-2 text-sm text-[#6B8E23]">
                  {product.category}
                </p>

                <h3 className="text-xl font-bold text-[#123524]">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {product.description}
                </p>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-2xl font-bold text-[#123524]">
                    ₹{product.price}
                  </span>

                  <Link
                    href="/shop"
                    className="rounded-full bg-[#123524] px-5 py-3 text-sm font-semibold text-white hover:bg-[#24543A]"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}