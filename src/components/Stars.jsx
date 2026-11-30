export default function Stars({ rating, reviews }) {
  const pct = (rating / 5) * 100
  return (
    <div className="stars" title={`Hodnocení ${rating.toLocaleString('cs-CZ')} z 5`}>
      <span className="stars-bar" aria-hidden="true">
        <span className="stars-fill" style={{ width: `${pct}%` }}>★★★★★</span>★★★★★
      </span>
      <span className="stars-num">
        {rating.toLocaleString('cs-CZ')} <span>({reviews})</span>
      </span>
    </div>
  )
}
