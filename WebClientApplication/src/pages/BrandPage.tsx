import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBrand } from "../api/brands";
import type { BrandWithProducts } from "../types";

export default function BrandPage() {
  const { id } = useParams<{ id: string }>();
  const [brand, setBrand] = useState<BrandWithProducts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getBrand(Number(id))
      .then(setBrand)
      .catch(() => setError("Brand not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;
  if (error || !brand)
    return <div className="text-center py-20 text-red-500">{error ?? "Not found."}</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="text-sm text-rose-500 hover:text-rose-700 mb-6 inline-block">
        ← Back to catalogue
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">{brand.name}</h1>
        <p className="text-sm text-gray-500 mb-2">{brand.countryOfOrigin}</p>
        {brand.websiteUrl && (
          <a
            href={brand.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-rose-500 hover:text-rose-700"
          >
            {brand.websiteUrl}
          </a>
        )}
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Products ({brand.products.length})
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {brand.products.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden group"
          >
            <div className="h-40 bg-gray-50 overflow-hidden">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">
                  🧴
                </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">{product.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
