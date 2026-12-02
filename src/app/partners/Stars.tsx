// src/app/partners/Stars.tsx: a partner's star rating (shown once they have 3 or more reviews).
export default function Stars({ rating, count }: { rating: number; count?: number }) {
  const full = Math.round(rating);
  return (
    <div className="gx-dirrate">
      <span className="gx-starrow" aria-hidden>{"★".repeat(full)}<span>{"★".repeat(5 - full)}</span></span>
      <b>{rating.toFixed(1)}</b>
      <span className="sr-only">out of 5</span>
      {count !== undefined && <small>({count} {count === 1 ? "review" : "reviews"})</small>}
    </div>
  );
}
