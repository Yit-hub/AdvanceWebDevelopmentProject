import { useEffect, useState, FormEvent } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getBrand, createBrand, updateBrand } from "../api/brands";

export default function BrandFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [countryOfOrigin, setCountryOfOrigin] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isEdit && id) {
      getBrand(Number(id)).then((b) => {
        setName(b.name);
        setCountryOfOrigin(b.countryOfOrigin);
        setWebsiteUrl(b.websiteUrl ?? "");
      });
    }
  }, [id, isEdit]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      name,
      countryOfOrigin,
      websiteUrl: websiteUrl || undefined,
    };

    try {
      if (isEdit && id) {
        await updateBrand(Number(id), payload);
      } else {
        await createBrand(payload);
      }
      navigate("/admin");
    } catch {
      setError("Failed to save brand.");
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300";

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/admin" className="text-sm text-rose-500 hover:text-rose-700 mb-6 inline-block">
        ← Back to dashboard
      </Link>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Brand" : "New Brand"}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Brand Name</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Country of Origin</label>
          <input required value={countryOfOrigin} onChange={(e) => setCountryOfOrigin(e.target.value)} className={inputCls} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Website URL (optional)</label>
          <input type="url" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} className={inputCls} />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white font-medium rounded-lg py-2 text-sm transition-colors"
        >
          {loading ? "Saving..." : isEdit ? "Update Brand" : "Create Brand"}
        </button>
      </form>
    </div>
  );
}
