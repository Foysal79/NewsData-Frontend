import type { NewsArticle } from "../types/news";

function fmt(d?: string) {
  if (!d) return "—";
  const dt = new Date(d);
  return Number.isNaN(dt.getTime()) ? d : dt.toLocaleString();
}

export default function NewsCard({ a }: { a: NewsArticle }) {
  const author = a.creator?.length ? a.creator.join(", ") : "—";
  const source = a.source_name || a.source_id || "—";
  const snippet = a.description || a.content || "";

  return (
    <div className="card bg-base-100 border shadow-sm">
      <div className="card-body gap-3">
        <a
          href={a.link}
          target="_blank"
          rel="noreferrer"
          className="card-title hover:underline"
        >
          {a.title || "(No title)"}
        </a>

        <div className="text-xs opacity-70 flex flex-wrap gap-x-4 gap-y-1">
          <span>
            <b>Author:</b> {author}
          </span>
          <span>
            <b>Date:</b> {fmt(a.pubDate)}
          </span>
          <span>
            <b>Source:</b> {source}
          </span>
        </div>

        {snippet ? <p className="text-sm leading-relaxed">{snippet}</p> : null}

        <div className="flex flex-wrap gap-2">
          {a.language ? (
            <span className="badge badge-outline">{a.language}</span>
          ) : null}
          {a.datatype ? (
            <span className="badge badge-outline">{a.datatype}</span>
          ) : null}
          {a.country?.slice(0, 3).map((c) => (
            <span key={c} className="badge badge-ghost">
              {c}
            </span>
          ))}
          {a.category?.slice(0, 4).map((c) => (
            <span key={c} className="badge badge-ghost">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
