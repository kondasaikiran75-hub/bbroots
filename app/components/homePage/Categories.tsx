import Link from "next/link";

const categories = [
  { name: "Natural Sweeteners", icon: "🍯" },
  { name: "Traditional Foods", icon: "🥛" },
  { name: "Healthy Snacks", icon: "🌾" },
  { name: "Herbal Powders", icon: "🌿" },
  { name: "Beverages", icon: "🍵" },
];

export default function Categories() {
  return (
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-[#123524] md:text-4xl">
            Shop by Category
          </h2>

          <p className="mt-3 text-gray-600">
            Explore our natural food collections
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
          {categories.map((category) => (
            <Link
              href="/shop"
              key={category.name}
              className="rounded-2xl bg-[#FFF8EB] p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-5xl">
                {category.icon}
              </div>

              <h3 className="font-semibold text-[#123524]">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}