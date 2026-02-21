import { useEffect, useMemo, useState } from "react";
import type { Filters, NewsArticle } from "../types/news";
import { fetchNews } from "../api/news";
import { useDebounce } from "../hooks/useDebounce";
import FiltersPanel from "../components/FiltersPanel";
import NewsCard from "../components/NewsCard";
import PaginationBar from "../components/PaginationBar";

const LIMIT = 20;

export default function Dashboard() {
  const [filters, setFiltersState] = useState<Filters>({ category: [] });
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<NewsArticle[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedFilters = useDebounce(filters, 350);

  const setFilters = (fn: (prev: Filters) => Filters) => {
    setPage(1);
    setFiltersState(fn);
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchNews({
          page,
          limit: LIMIT,
          filters: debouncedFilters,
        });
        setItems(res.data.items);
        setTotalPages(res.data.totalPages || 1);
        setTotal(res.data.total || 0);
      } catch (e: any) {
        setError(e?.message || "Failed to load news");
      } finally {
        setLoading(false);
      }
    })();
  }, [page, debouncedFilters]);

  // options derived from current page items
  const languages = useMemo(
    () => uniq(items.map((x) => x.language).filter(Boolean) as string[]),
    [items],
  );
  const countries = useMemo(
    () => uniq(items.flatMap((x) => x.country || [])),
    [items],
  );
  const categories = useMemo(
    () => uniq(items.flatMap((x) => x.category || [])),
    [items],
  );
  const datatypes = useMemo(
    () => uniq(items.map((x) => x.datatype).filter(Boolean) as string[]),
    [items],
  );

  return (
    <div className="min-h-screen bg-base-200">
      <div className="navbar bg-base-100 border-b">
        <div className="mx-auto max-w-6xl w-full px-4 flex justify-between">
          <div>
            <div className="text-xl font-bold">News Dashboard</div>
            <div className="text-xs opacity-70">
              Frontend talks only to your Express API
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm">
              Total: <span className="font-bold">{total}</span>
            </div>
            <PaginationBar
              page={page}
              totalPages={totalPages}
              onPrev={() => setPage((p) => Math.max(1, p - 1))}
              onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 grid grid-cols-1 md:grid-cols-[340px_1fr] gap-4 items-start">
        <FiltersPanel
          filters={filters}
          setFilters={setFilters}
          languages={languages}
          countries={countries}
          categories={categories}
          datatypes={datatypes}
        />

        <main className="space-y-3">
          {loading ? <div className="alert alert-info">Loading...</div> : null}
          {error ? <div className="alert alert-error">{error}</div> : null}
          {!loading && !error && items.length === 0 ? (
            <div className="alert">No results. Try relaxing filters.</div>
          ) : null}

          <div className="space-y-3">
            {items.map((a) => (
              <NewsCard key={a.externalId} a={a} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function uniq(arr: string[]) {
  return Array.from(new Set(arr)).sort((a, b) => a.localeCompare(b));
}
