import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import searchIcon from "../assets/icons/search-icon.png";
import checklistIcon from "../assets/icons/checklist.png";
import natureIcon from "../assets/icons/nature-icon.png";
import { getLifeQuote, type LifeQuote } from "../api/quotes";

const ROSE_FILTER =
  "brightness(0) saturate(100%) invert(40%) sepia(73%) saturate(3194%) hue-rotate(325deg) brightness(96%) contrast(96%)";

export default function LandingPage() {
  const [quote, setQuote] = useState<LifeQuote | null>(null);
  const [quoteError, setQuoteError] = useState(false);

  useEffect(() => {
    getLifeQuote()
      .then(setQuote)
      .catch(() => setQuoteError(true));
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-rose-50 to-pink-100 py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 leading-tight">
            Discover Your Perfect
            <span className="text-rose-500"> Skincare Routine</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Explore our curated catalogue of skincare products. Find the right products for your skin type, routine step, and goals.
          </p>
          <Link
            to="/products"
            className="inline-block bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-3 rounded-full transition-colors text-base shadow-md"
          >
            Browse Products
          </Link>
          {quote && !quoteError && (
            <figure className="mt-10 max-w-2xl mx-auto">
              <blockquote className="text-base md:text-lg italic text-gray-700 leading-relaxed">
                &ldquo;{quote.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-sm text-rose-500 font-medium">
                — {quote.author}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-10">Why use our catalogue?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: searchIcon,
                title: "Smart Filtering",
                desc: "Filter by skin type, routine step, or brand to find exactly what your skin needs.",
              },
              {
                icon: checklistIcon,
                title: "Detailed Ingredients",
                desc: "Full ingredient lists and usage instructions for every product in our database.",
              },
              {
                icon: natureIcon,
                title: "Curated Brands",
                desc: "Products sourced from trusted, well-known skincare brands around the world.",
              },
            ].map((f) => (
              <div key={f.title} className="text-center p-6 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center">
                    <img
                      src={f.icon}
                      alt={f.title}
                      className="w-9 h-9 object-contain"
                      style={{ filter: ROSE_FILTER }}
                    />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Routine steps overview */}
      <section className="py-16 px-4 bg-rose-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">The 9-Step Korean Skincare Routine</h2>
          <p className="text-gray-500 mb-8 text-sm">Browse products for every step of your routine</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Oil-based cleanser",
              "Water-based cleanser",
              "Toner",
              "Essence",
              "Serum",
              "Mask",
              "Eye cream",
              "Moisturiser",
              "Sun protection",
            ].map((step, i) => (
              <span
                key={step}
                className="bg-white border border-rose-100 text-rose-600 text-sm px-4 py-2 rounded-full shadow-sm"
              >
                <span className="text-rose-300 mr-1 font-medium">{i + 1}.</span>
                {step}
              </span>
            ))}
          </div>
          <Link
            to="/products"
            className="inline-block mt-8 text-rose-500 hover:text-rose-700 font-medium text-sm underline underline-offset-2"
          >
            View all products →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-white text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Have questions?</h2>
        <p className="text-gray-500 text-sm mb-6">Check our FAQ or learn more about us.</p>
        <div className="flex justify-center gap-4">
          <Link
            to="/faq"
            className="border border-rose-300 text-rose-500 hover:bg-rose-50 font-medium px-6 py-2 rounded-full text-sm transition-colors"
          >
            View FAQ
          </Link>
          <Link
            to="/about"
            className="border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2 rounded-full text-sm transition-colors"
          >
            About Us
          </Link>
        </div>
      </section>
    </div>
  );
}
