
import Categories from "../components/homePage/Categories";
import FeaturedProducts from "../components/homePage/FeaturedProducts";
import Footer from "../components/homePage/Footer";
import Header from "../components/homePage/Header";
import Headers from "../components/homePage/Header";
import Hero from "../components/homePage/Hero";
import WhyChooseUs from "../components/homePage/WhyChooseUs";


export default function HomePage() {
  return (
    <div >
<>
      <Header />

      <main>
        <Hero />

        <Categories />

        <FeaturedProducts />

        <WhyChooseUs />

        <section
          id="about"
          className="bg-[#FFF8EB] px-5 py-20 text-center"
        >
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-[#123524] md:text-4xl">
              Our Story
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              At BB Roots, we believe that good food
              begins with good ingredients.
              Our mission is to bring natural,
              traditional, and wholesome food
              choices closer to every home.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
    </div>
  );
}