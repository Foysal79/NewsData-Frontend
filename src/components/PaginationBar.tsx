export default function PaginationBar(props: {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const { page, totalPages, onPrev, onNext } = props;

  return (
    <div className="join">
      <button
        className="btn btn-sm join-item"
        onClick={onPrev}
        disabled={page <= 1}
      >
        Prev
      </button>
      <button className="btn btn-sm join-item btn-ghost pointer-events-none">
        Page <b>{page}</b> / {totalPages || 1}
      </button>
      <button
        className="btn btn-sm join-item"
        onClick={onNext}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
}
