// src/app/partners/Stars.tsx: a partner's star rating (shown once they have 3 or more reviews).
export default function Stars({ rating, count, bare }: { rating: number; count?: number; bare?: boolean }) {
  const full = Math.round(rating);
  return (
    <div className="gx-dirrate">
      <span className="gx-starrow" aria-hidden>{"★".repeat(full)}<span>{"★".repeat(5 - full)}</span></span>
      {bare ? <span className="sr-only">{rating.toFixed(1)} out of 5</span> : <><b>{rating.toFixed(1)}</b><span className="sr-only">out of 5</span></>}
      {count !== undefined && <small>({count} {count === 1 ? "review" : "reviews"})</small>}
    </div>
  );
}
