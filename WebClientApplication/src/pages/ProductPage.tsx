import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../api/products";
import type { Product } from "../types";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getProduct(Number(id))
      .then(setProduct)
      .catch(() => setError("Product not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;
  if (error || !product)
    return <div className="text-center py-20 text-red-500">{error ?? "Not found."}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="text-sm text-rose-500 hover:text-rose-700 mb-6 inline-block">
        ← Back to catalogue
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="md:flex">
          <div className="md:w-72 h-72 bg-gray-50 flex-shrink-0">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 text-6xl">
                🧴
              </div>
            )}
          </div>
          <div className="p-6 flex-1">
            <Link
              to={`/brands/${product.brand.id}`}
              className="text-sm text-rose-500 hover:text-rose-700 font-medium"
            >
              {product.brand.name}
            </Link>
            <h1 className="text-2xl font-bold text-gray-800 mt-1 mb-3">{product.name}</h1>

            {product.barcode && (
              <p className="text-xs text-gray-400 mb-3">Barcode: {product.barcode}</p>
            )}

            <div className="flex flex-wrap gap-1 mb-4">
              {product.routineSteps.map(({ routineStep }) => (
                <span key={routineStep.id} className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full">
                  {routineStep.name}
                </span>
              ))}
              {product.skinTypes.map(({ skinType }) => (
                <span key={skinType.id} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                  {skinType.name}
                </span>
              ))}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
          </div>
        </div>

        <div className="border-t border-gray-100 p-6 grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              How to Use
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">{product.howToUse}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Ingredients
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">{product.ingredients}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
