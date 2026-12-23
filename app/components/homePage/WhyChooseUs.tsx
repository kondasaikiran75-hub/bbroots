const features = [
  {
    title: "Natural Goodness",
    description:
      "Discover products inspired by nature and traditional food choices.",
    icon: "🌿",
  },
  {
    title: "Wholesome Nutrition",
    description:
      "Explore thoughtfully selected ingredients for everyday meals.",
    icon: "💚",
  },
  {
    title: "Traditional Roots",
    description:
      "Bringing familiar flavors and traditional goodness to your home.",
    icon: "🌾",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-[#123524] md:text-4xl">
          Why Choose BB Roots?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-[#E7E8DC] p-8 text-center"
            >
              <div className="mb-5 text-5xl">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123524]">
                {feature.title}
              </h3>

              <p className="leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}