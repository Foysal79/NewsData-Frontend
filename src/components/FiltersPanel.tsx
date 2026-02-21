import type { Filters } from "../types/news";

type Props = {
  filters: Filters;
  setFilters: (fn: (prev: Filters) => Filters) => void;
  languages: string[];
  countries: string[];
  categories: string[];
  datatypes: string[];
};

export default function FiltersPanel({
  filters,
  setFilters,
  languages,
  countries,
  categories,
  datatypes,
}: Props) {
  return (
    <div className="card bg-base-100 border shadow-sm sticky top-4">
      <div className="card-body gap-4">
        <h2 className="card-title">Filters (AND)</h2>

        <div className="grid grid-cols-1 gap-3">
          <div>
            <label className="label">
              <span className="label-text">Date From</span>
            </label>
            <input
              type="date"
              className="input input-bordered w-full"
              value={filters.from || ""}
              onChange={(e) =>
                setFilters((p) => ({ ...p, from: e.target.value || undefined }))
              }
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Date To</span>
            </label>
            <input
              type="date"
              className="input input-bordered w-full"
              value={filters.to || ""}
              onChange={(e) =>
                setFilters((p) => ({ ...p, to: e.target.value || undefined }))
              }
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Author / Creator</span>
            </label>
            <input
              className="input input-bordered w-full"
              placeholder="e.g. jhw"
              value={filters.author || ""}
              onChange={(e) =>
                setFilters((p) => ({
                  ...p,
                  author: e.target.value || undefined,
                }))
              }
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Language</span>
            </label>
            <select
              className="select select-bordered w-full"
              value={filters.language || ""}
              onChange={(e) =>
                setFilters((p) => ({
                  ...p,
                  language: e.target.value || undefined,
                }))
              }
            >
              <option value="">All</option>
              {languages.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">
              <span className="label-text">Country</span>
            </label>
            <select
              className="select select-bordered w-full"
              value={filters.country || ""}
              onChange={(e) =>
                setFilters((p) => ({
                  ...p,
                  country: e.target.value || undefined,
                }))
              }
            >
              <option value="">All</option>
              {countries.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">
              <span className="label-text">Datatype</span>
            </label>
            <select
              className="select select-bordered w-full"
              value={filters.datatype || ""}
              onChange={(e) =>
                setFilters((p) => ({
                  ...p,
                  datatype: e.target.value || undefined,
                }))
              }
            >
              <option value="">All</option>
              {datatypes.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">
              <span className="label-text">Category (multi)</span>
            </label>
            <div className="border rounded-xl p-3 max-h-56 overflow-auto space-y-2">
              {categories.length ? (
                categories.map((c) => {
                  const checked = filters.category.includes(c);
                  return (
                    <label
                      key={c}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={checked}
                        onChange={() =>
                          setFilters((p) => {
                            const next = new Set(p.category);
                            checked ? next.delete(c) : next.add(c);
                            return { ...p, category: Array.from(next) };
                          })
                        }
                      />
                      <span className="text-sm">{c}</span>
                    </label>
                  );
                })
              ) : (
                <p className="text-sm opacity-70">
                  No categories found on this page.
                </p>
              )}
            </div>
          </div>

          <button
            className="btn btn-outline"
            onClick={() =>
              setFilters(() => ({
                from: undefined,
                to: undefined,
                author: undefined,
                language: undefined,
                country: undefined,
                datatype: undefined,
                category: [],
              }))
            }
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
