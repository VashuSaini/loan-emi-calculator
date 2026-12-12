export default function DonutChart({ principal, interest }) {
  const total = principal + interest;
  const interestShare = total > 0 ? interest / total : 0;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="donut">
      <svg viewBox="0 0 180 180" role="img" aria-label={`Interest is ${Math.round(interestShare * 100)}% of total repayment`}>
        <circle cx="90" cy="90" r={radius} fill="none" stroke="#a9c8f7" strokeWidth="22" />
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="#1e3a8a"
          strokeWidth="22"
          strokeDasharray={`${interestShare * circumference} ${circumference}`}
          transform="rotate(-90 90 90)"
          className="donut-arc"
        />
      </svg>
      <div className="donut-label">
        <strong>{Math.round(interestShare * 100)}%</strong>
        <span>Interest</span>
      </div>
    </div>
  );
}
