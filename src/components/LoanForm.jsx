import { RupeeIcon, PercentIcon, CalendarIcon, CalculatorIcon } from './Icons';

const FIELDS = [
  { key: 'amount', label: 'Loan Amount (₹)', icon: <RupeeIcon />, hint: 'Min. ₹10,000', step: 1000, min: 10000 },
  { key: 'rate', label: 'Interest Rate (%)', icon: <PercentIcon />, hint: 'Between 1% and 30%', step: 0.1, min: 1, max: 30 },
  { key: 'tenure', label: 'Tenure (Years)', icon: <CalendarIcon />, hint: 'Between 1 and 30 years', step: 1, min: 1, max: 30 },
];

export default function LoanForm({ values, errors, onChange, onSubmit }) {
  return (
    <form
      className="card form-card"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      noValidate
    >
      <h2>Enter Loan Details</h2>
      <p className="subtitle">Get your monthly EMI in seconds</p>

      {FIELDS.map(({ key, label, icon, hint, step, min, max }) => (
        <div className="field" key={key}>
          <span className="field-icon">{icon}</span>
          <div className="field-body">
            <label htmlFor={key}>{label}</label>
            <input
              id={key}
              type="number"
              inputMode="decimal"
              value={values[key]}
              step={step}
              min={min}
              max={max}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={`${key}-hint`}
              onChange={(e) => onChange(key, e.target.value)}
            />
            <small id={`${key}-hint`} className={errors[key] ? 'hint error' : 'hint'}>
              {errors[key] || hint}
            </small>
          </div>
        </div>
      ))}

      <button type="submit" className="calc-btn">
        <CalculatorIcon />
        Calculate EMI
      </button>
    </form>
  );
}
