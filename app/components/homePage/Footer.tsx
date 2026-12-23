import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#123524] px-5 py-14 text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h2 className="mb-4 text-3xl font-bold text-[#D4AF37]">
            BB Roots
          </h2>

          <p className="max-w-sm leading-7 text-gray-300">
            Goodness from our Roots. Bringing natural
            and wholesome food choices to your everyday life.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-300">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/#about">About Us</Link>
            <Link href="/#contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">
            Customer Support
          </h3>

          <p className="mb-3 text-gray-300">
            For product and order enquiries, contact BB Roots.
          </p>

          <p className="text-gray-300">
            Contact details coming soon.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/20 pt-6 text-center text-sm text-gray-300">
        © 
        {/* {new Date().getFullYear()} */}
         BB Roots. All rights reserved.

      </div>
    </footer>
  );
}