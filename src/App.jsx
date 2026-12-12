import { useState } from 'react';
import LoanForm from './components/LoanForm';
import ResultPanel from './components/ResultPanel';
import { LogoHouse } from './components/Icons';
import { calculateEmi, validate } from './emi';

const DEFAULTS = { amount: '500000', rate: '8.5', tenure: '5' };
const compute = (v) => calculateEmi(Number(v.amount), Number(v.rate), Number(v.tenure));

export default function App() {
  const [values, setValues] = useState(DEFAULTS);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(() => compute(DEFAULTS));

  const handleChange = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = () => {
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setResult(compute(values));
  };

  return (
    <div className="page">
      <div className="dots" aria-hidden="true" />
      <div className="blob blob-tr" aria-hidden="true" />
      <div className="blob blob-bl" aria-hidden="true" />

      <header className="header">
        <LogoHouse />
        <div>
          <h1>Loan EMI Calculator</h1>
          <p>Plan smarter. Borrow better.</p>
        </div>
      </header>

      <main className="layout">
        <LoanForm values={values} errors={errors} onChange={handleChange} onSubmit={handleSubmit} />
        <ResultPanel result={result} />
      </main>
    </div>
  );
}
