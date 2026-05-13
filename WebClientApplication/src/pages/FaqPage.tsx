import { useState } from "react";

const faqs = [
  {
    q: "What is Koskaer?",
    a: "Koskaer is a product exhibition platform. We catalogue skincare products with full ingredient lists, usage instructions, and skin type information. We do not sell products.",
  },
  {
    q: "Can I buy products here?",
    a: "No. We are an information resource only. To purchase a product you see here, visit the brand's official website or a retailer of your choice.",
  },
  {
    q: "What is the 9-step skincare routine?",
    a: "The 9-step routine is a Korean skincare framework: Oil-based cleanser → Water-based cleanser → Toner → Essence → Serum → Mask → Eye cream → Moisturiser → Sun protection. You do not need to use all nine steps — use what works for your skin.",
  },
  {
    q: "How do I know which products suit my skin type?",
    a: "Each product in our catalogue lists the skin types it is suited for: Oily, Dry, Combination, Sensitive, or Normal. Use the skin type filter on the products page to narrow down results.",
  },
  {
    q: "How do I search by ingredient?",
    a: "Currently our search covers product names. Full ingredient search is on our roadmap. In the meantime, open a product's detail page to see its complete ingredient list.",
  },
  {
    q: "How often is the catalogue updated?",
    a: "Our admin team reviews and adds new products regularly. If you would like to suggest a product, contact us at hello@koskaer.com.",
  },
  {
    q: "Can I scan a barcode to find a product?",
    a: "Yes. If a product has a registered barcode in our database, it can be looked up via our barcode API at /api/products/barcode/:code.",
  },
  {
    q: "Is the product information verified?",
    a: "We do our best to ensure accuracy, but ingredient lists and formulations can change. Always verify important details with the product packaging or the brand directly.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-4 flex justify-between items-center gap-4 hover:text-rose-600 transition-colors"
      >
        <span className="font-medium text-gray-800 text-sm">{q}</span>
        <span className="text-rose-400 text-lg flex-shrink-0">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <p className="text-sm text-gray-500 pb-4 leading-relaxed">{a}</p>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Frequently Asked Questions</h1>
      <div className="w-12 h-1 bg-rose-400 rounded mb-8" />
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-2">
        {faqs.map((faq) => (
          <FaqItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </div>
    </div>
  );
}
