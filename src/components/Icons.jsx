const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const RupeeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base}>
    <path d="M6 4h12M6 9h12M13 20 6 13h3a4.5 4.5 0 0 0 0-9" />
  </svg>
);

export const PercentIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base}>
    <path d="M19 5 5 19" />
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="17.5" cy="17.5" r="2.5" />
  </svg>
);

export const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01" />
  </svg>
);

export const CalculatorIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base}>
    <rect x="5" y="2.5" width="14" height="19" rx="2" />
    <rect x="8" y="5.5" width="8" height="3.5" rx="0.5" />
    <path d="M8.5 12.5h.01M12 12.5h.01M15.5 12.5h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01M8.5 18.5h.01M12 18.5h.01M15.5 18.5h.01" />
  </svg>
);

export const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#22c55e" />
    <path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BulbIcon = () => (
  <svg viewBox="0 0 24 24" width="30" height="30" {...base} stroke="#2f6fe4">
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
    <path d="M12 0.5v.01M3.5 4l.8.8M20.5 4l-.8.8M1 11h1M22 11h1" />
  </svg>
);

export const CoinsIcon = () => (
  <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
    <defs>
      <linearGradient id="coin" x1="0" x2="1">
        <stop offset="0" stopColor="#3b82f6" />
        <stop offset="1" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    {[30, 22, 14].map((y) => (
      <g key={y}>
        <rect x="6" y={y} width="22" height="8" rx="4" fill="url(#coin)" />
        <ellipse cx="17" cy={y + 2.5} rx="10" ry="2.6" fill="#93c5fd" />
      </g>
    ))}
    {[34, 26].map((y) => (
      <g key={y}>
        <rect x="20" y={y} width="22" height="8" rx="4" fill="url(#coin)" />
        <ellipse cx="31" cy={y + 2.5} rx="10" ry="2.6" fill="#bfdbfe" />
      </g>
    ))}
  </svg>
);

export const WalletIcon = () => (
  <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
    <path d="M10 14 30 7l4 7" fill="#c4b5fd" />
    <rect x="6" y="13" width="34" height="27" rx="5" fill="#8b5cf6" />
    <rect x="28" y="22" width="14" height="10" rx="4" fill="#c4b5fd" />
    <circle cx="33" cy="27" r="2" fill="#7c3aed" />
  </svg>
);

export const LogoHouse = () => (
  <svg viewBox="0 0 120 110" width="120" height="110" aria-hidden="true">
    <circle cx="60" cy="58" r="50" fill="#e8f0fe" />
    <path d="M18 54 60 18l42 36" fill="none" stroke="#1d4ed8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M86 28v14" stroke="#1d4ed8" strokeWidth="9" strokeLinecap="round" />
    <path d="M28 54v26" stroke="#1d4ed8" strokeWidth="9" strokeLinecap="round" />
    <g fill="#1e3a8a">
      <rect x="51" y="50" width="8" height="8" rx="1" />
      <rect x="61" y="50" width="8" height="8" rx="1" />
      <rect x="51" y="60" width="8" height="8" rx="1" />
      <rect x="61" y="60" width="8" height="8" rx="1" />
    </g>
    <path d="M14 98c30-2 62-12 92-36-14 26-46 40-92 36Z" fill="#3b82f6" />
  </svg>
);

export const HouseIllustration = () => (
  <svg viewBox="0 0 360 230" className="house-illustration" aria-hidden="true">
    <circle cx="200" cy="120" r="110" fill="rgba(255,255,255,0.08)" />
    {/* ground */}
    <path d="M10 222c80-10 260-10 340 0v8H10Z" fill="#e2e8f0" />
    {/* tree */}
    <rect x="52" y="160" width="6" height="55" fill="#7c5a3a" />
    <ellipse cx="55" cy="150" rx="22" ry="38" fill="#4ade80" />
    <ellipse cx="50" cy="145" rx="10" ry="26" fill="#86efac" opacity="0.6" />
    {/* chimney */}
    <rect x="270" y="20" width="22" height="60" fill="#f8fafc" />
    <rect x="266" y="14" width="30" height="10" rx="2" fill="#e2e8f0" />
    {/* side wing */}
    <path d="M80 110h70v105H80Z" fill="#f1f5f9" />
    <path d="M70 116 115 78h40v38Z" fill="#1d4ed8" />
    {/* main body */}
    <path d="M140 110h170v105H140Z" fill="#ffffff" />
    <path d="M125 120 225 30l100 90" fill="#2563eb" />
    <path d="M140 118 225 42l85 76" fill="#ffffff" />
    <path d="M125 120 225 30l100 90" fill="none" stroke="#1e40af" strokeWidth="6" strokeLinejoin="round" />
    {/* attic window */}
    <g fill="#1d4ed8">
      <rect x="208" y="72" width="34" height="34" rx="2" />
    </g>
    <path d="M225 72v34M208 89h34" stroke="#fff" strokeWidth="3" />
    {/* door */}
    <rect x="205" y="140" width="40" height="75" rx="2" fill="#1e3a8a" />
    <circle cx="237" cy="180" r="2.5" fill="#93c5fd" />
    {/* windows */}
    {[95, 260].map((x) => (
      <g key={x}>
        <rect x={x} y="140" width="36" height="36" rx="2" fill="#1d4ed8" />
        <path d={`M${x + 18} 140v36M${x} 158h36`} stroke="#fff" strokeWidth="3" />
      </g>
    ))}
    {/* bushes */}
    <ellipse cx="160" cy="215" rx="18" ry="10" fill="#22c55e" />
    <ellipse cx="290" cy="214" rx="16" ry="9" fill="#22c55e" />
    <ellipse cx="335" cy="212" rx="14" ry="12" fill="#16a34a" />
  </svg>
);
