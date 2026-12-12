import DonutChart from './DonutChart';
import { CheckIcon, CoinsIcon, WalletIcon, BulbIcon, HouseIllustration } from './Icons';
import { formatINR } from '../emi';

export default function ResultPanel({ result }) {
  const { emi, totalInterest, totalRepayment, principal } = result;

  return (
    <section className="card result-card" aria-live="polite">
      <div className="result-hero">
        <div className="hero-text">
          <span className="ready-badge">
            <CheckIcon /> Your EMI is ready!
          </span>
          <p className="emi-value">₹ {formatINR(emi)}</p>
          <p className="per-month">per month</p>
        </div>
        <HouseIllustration />
        <svg className="hero-wave" viewBox="0 0 900 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40C250 20 600 0 900 10V60H0Z" fill="#fff" />
        </svg>
      </div>

      <div className="result-body">
        <div className="stats">
          <div className="stat stat-blue">
            <span className="stat-icon"><CoinsIcon /></span>
            <div>
              <p>Total Interest</p>
              <strong>₹ {formatINR(totalInterest)}</strong>
            </div>
          </div>
          <div className="stat stat-purple">
            <span className="stat-icon"><WalletIcon /></span>
            <div>
              <p>Total Repayment</p>
              <strong>₹ {formatINR(totalRepayment)}</strong>
            </div>
          </div>
        </div>

        <h3>Amortization Summary</h3>
        <div className="summary">
          <DonutChart principal={principal} interest={totalInterest} />
          <ul className="legend">
            <li>
              <span className="dot dot-dark" />
              <span className="legend-label">Principal Amount</span>
              <span className="legend-value">₹ {formatINR(principal)}</span>
            </li>
            <li>
              <span className="dot dot-light" />
              <span className="legend-label">Total Interest</span>
              <span className="legend-value">₹ {formatINR(totalInterest)}</span>
            </li>
          </ul>
        </div>

        <div className="tip">
          <BulbIcon />
          <p>Tip: A higher down payment can help you reduce your EMI and total interest.</p>
        </div>
      </div>
    </section>
  );
}
