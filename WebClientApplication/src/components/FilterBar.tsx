import { useEffect, useState } from "react";
import client from "../api/client";
import type { Brand, RoutineStep, SkinType, ProductFilters } from "../types";

interface Props {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
}

export default function FilterBar({ filters, onChange }: Props) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [routineSteps, setRoutineSteps] = useState<RoutineStep[]>([]);
  const [skinTypes, setSkinTypes] = useState<SkinType[]>([]);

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
  }, []);

  function update(patch: Partial<ProductFilters>) {
    onChange({ ...filters, ...patch });
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
      <div className="flex flex-wrap gap-3 items-end">
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search ?? ""}
          onChange={(e) => update({ search: e.target.value || undefined })}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-[160px] focus:outline-none focus:ring-2 focus:ring-rose-300"
        />

        <select
          value={filters.brandId ?? ""}
          onChange={(e) =>
            update({ brandId: e.target.value ? Number(e.target.value) : undefined })
          }
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          value={filters.routineStepId ?? ""}
          onChange={(e) =>
            update({ routineStepId: e.target.value ? Number(e.target.value) : undefined })
          }
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
        >
          <option value="">All Steps</option>
          {routineSteps.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <select
          value={filters.skinTypeId ?? ""}
          onChange={(e) =>
            update({ skinTypeId: e.target.value ? Number(e.target.value) : undefined })
          }
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
        >
          <option value="">All Skin Types</option>
          {skinTypes.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          onClick={() =>
            update({ sort: filters.sort === "name_asc" ? "name_desc" : "name_asc" })
          }
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          {filters.sort === "name_desc" ? "Z → A" : "A → Z"}
        </button>

        <button
          onClick={() => onChange({})}
          className="text-sm text-rose-500 hover:text-rose-700 transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
