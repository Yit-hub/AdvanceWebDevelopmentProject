import { useEffect, useState, FormEvent } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProduct, createProduct, updateProduct } from "../api/products";
import client from "../api/client";
import type { Brand, RoutineStep, SkinType } from "../types";

export default function ProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [brands, setBrands] = useState<Brand[]>([]);
  const [routineSteps, setRoutineSteps] = useState<RoutineStep[]>([]);
  const [skinTypes, setSkinTypes] = useState<SkinType[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [howToUse, setHowToUse] = useState("");
  const [brandId, setBrandId] = useState<number | "">("");
  const [barcode, setBarcode] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [selectedRoutineSteps, setSelectedRoutineSteps] = useState<number[]>([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState<number[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      client.get<Brand[]>("/api/brands"),
      client.get<RoutineStep[]>("/api/routine-steps"),
      client.get<SkinType[]>("/api/skin-types"),
    ]).then(([b, r, s]) => {
      setBrands(b.data);
      setRoutineSteps(r.data);
      setSkinTypes(s.data);
    });

    if (isEdit && id) {
      getProduct(Number(id)).then((p) => {
        setName(p.name);
        setDescription(p.description);
        setIngredients(p.ingredients);
        setHowToUse(p.howToUse);
        setBrandId(p.brandId);
        setBarcode(p.barcode ?? "");
        setImageUrl(p.imageUrl ?? "");
        setSelectedRoutineSteps(p.routineSteps.map((rs) => rs.routineStep.id));
        setSelectedSkinTypes(p.skinTypes.map((st) => st.skinType.id));
      });
    }
  }, [id, isEdit]);

  function toggleMulti(
    value: number,
    current: number[],
    setter: (v: number[]) => void
  ) {
    if (current.includes(value)) {
      setter(current.filter((v) => v !== value));
    } else {
      setter([...current, value]);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!brandId) { setError("Select a brand."); return; }
    setError(null);
    setLoading(true);

    const payload = {
      name,
      description,
      ingredients,
      howToUse,
      brandId: Number(brandId),
      barcode: barcode || undefined,
      imageUrl: imageUrl || undefined,
      routineStepIds: selectedRoutineSteps,
      skinTypeIds: selectedSkinTypes,
    };

    try {
      if (isEdit && id) {
        await updateProduct(Number(id), payload);
      } else {
        await createProduct(payload);
      }
      navigate("/admin");
    } catch {
      setError("Failed to save product.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/admin" className="text-sm text-rose-500 hover:text-rose-700 mb-6 inline-block">
        ← Back to dashboard
      </Link>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Product" : "New Product"}
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>
        )}

        <Field label="Name">
          <input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </Field>

        <Field label="Brand">
          <select required value={brandId} onChange={(e) => setBrandId(Number(e.target.value))} className={inputCls}>
            <option value="">Select brand...</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </Field>

        <Field label="Description">
          <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={inputCls} />
        </Field>

        <Field label="Ingredients">
          <textarea required value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows={3} className={inputCls} />
        </Field>

        <Field label="How to Use">
          <textarea required value={howToUse} onChange={(e) => setHowToUse(e.target.value)} rows={3} className={inputCls} />
        </Field>

        <Field label="Barcode (optional)">
          <input value={barcode} onChange={(e) => setBarcode(e.target.value)} className={inputCls} />
        </Field>

        <Field label="Image URL (optional)">
          <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className={inputCls} />
        </Field>

        <Field label="Routine Steps">
          <div className="flex flex-wrap gap-2">
            {routineSteps.map((rs) => (
              <button
                key={rs.id}
                type="button"
                onClick={() => toggleMulti(rs.id, selectedRoutineSteps, setSelectedRoutineSteps)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  selectedRoutineSteps.includes(rs.id)
                    ? "bg-rose-500 text-white border-rose-500"
                    : "bg-white text-gray-600 border-gray-200 hover:border-rose-300"
                }`}
              >
                {rs.name}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Skin Types">
          <div className="flex flex-wrap gap-2">
            {skinTypes.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => toggleMulti(st.id, selectedSkinTypes, setSelectedSkinTypes)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  selectedSkinTypes.includes(st.id)
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
                }`}
              >
                {st.name}
              </button>
            ))}
          </div>
        </Field>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white font-medium rounded-lg py-2 text-sm transition-colors"
        >
          {loading ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
        </button>
      </form>
    </div>
  );
}

const inputCls =
  "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
    </div>
  );
}
