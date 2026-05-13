import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/products";
import FilterBar from "../components/FilterBar";
import type { Product, ProductFilters } from "../types";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getProducts(filters)
      .then(setProducts)
      .catch(() => setError("Failed to load products."))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Product Catalogue</h1>
      <FilterBar filters={filters} onChange={setFilters} />

      {loading && (
        <div className="text-center py-20 text-gray-400">Loading products...</div>
      )}
      {error && (
        <div className="text-center py-20 text-red-500">{error}</div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="text-center py-20 text-gray-400">No products found.</div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden group"
            >
              <div className="h-48 bg-gray-50 overflow-hidden">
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
                <p className="text-xs text-rose-500 font-medium mb-1">{product.brand.name}</p>
                <h2 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
                  {product.name}
                </h2>
                <div className="flex flex-wrap gap-1">
                  {product.routineSteps.map(({ routineStep }) => (
                    <span
                      key={routineStep.id}
                      className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full"
                    >
                      {routineStep.name}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
