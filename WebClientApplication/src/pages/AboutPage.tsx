export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">About Us</h1>
      <div className="w-12 h-1 bg-rose-400 rounded mb-8" />

      <div className="prose prose-gray max-w-none space-y-6 text-gray-600 leading-relaxed">
        <p>
          <strong className="text-gray-800">Koskaer</strong> is an independent product exhibition platform dedicated to helping skincare enthusiasts discover, understand, and choose the right products for their unique skin.
        </p>

        <p>
          We are not a shop. We do not sell products. Our mission is purely educational — we curate detailed information about skincare products from reputable brands worldwide so that you can make informed decisions about your routine.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-2">Our Mission</h2>
        <p>
          Navigating the skincare world can be overwhelming. With thousands of products, conflicting advice, and complex ingredient lists, it is hard to know where to start. We believe everyone deserves access to clear, unbiased product information.
        </p>
        <p>
          Our catalogue is built around the structure of a skincare routine — from cleansing to sun protection — making it easy to find products for every step and every skin type.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-2">What We Cover</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-600">
          <li>Full ingredient lists for transparency</li>
          <li>Step-by-step usage instructions</li>
          <li>Skin type suitability information</li>
          <li>Brand origin and background</li>
          <li>Barcode lookup for in-store identification</li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-2">Contact</h2>
        <p>
          For product submissions, corrections, or general enquiries, please reach out to us at{" "}
          <a href="mailto:hello@koskaer.com" className="text-rose-500 hover:underline">
            hello@koskaer.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
