import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "../api/products";
import { getBrands, deleteBrand } from "../api/brands";
import type { Product, Brand } from "../types";

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const [p, b] = await Promise.all([getProducts(), getBrands()]);
    setProducts(p);
    setBrands(b);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleDeleteProduct(id: number) {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleDeleteBrand(id: number) {
    if (!confirm("Delete this brand? All associated products will be affected.")) return;
    await deleteBrand(id);
    setBrands((prev) => prev.filter((b) => b.id !== id));
    await load();
  }

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Products section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Products ({products.length})</h2>
          <Link
            to="/admin/products/new"
            className="bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + New Product
          </Link>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Brand</th>
                <th className="text-left px-4 py-3">Routine Steps</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{product.name}</td>
                  <td className="px-4 py-3 text-gray-500">{product.brand.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {product.routineSteps.map(({ routineStep }) => (
                        <span key={routineStep.id} className="text-xs bg-rose-50 text-rose-500 px-2 py-0.5 rounded-full">
                          {routineStep.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/admin/products/${product.id}/edit`}
                      className="text-rose-500 hover:text-rose-700 mr-4"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="text-red-400 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Brands section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Brands ({brands.length})</h2>
          <Link
            to="/admin/brands/new"
            className="bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + New Brand
          </Link>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
              <tr>
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Country</th>
                <th className="text-left px-4 py-3">Website</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {brands.map((brand) => (
                <tr key={brand.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{brand.name}</td>
                  <td className="px-4 py-3 text-gray-500">{brand.countryOfOrigin}</td>
                  <td className="px-4 py-3">
                    {brand.websiteUrl && (
                      <a href={brand.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-rose-500 hover:underline">
                        {brand.websiteUrl}
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/admin/brands/${brand.id}/edit`}
                      className="text-rose-500 hover:text-rose-700 mr-4"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDeleteBrand(brand.id)}
                      className="text-red-400 hover:text-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
