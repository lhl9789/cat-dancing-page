const CatSvg = ({ className, style }) => (
  <svg
    viewBox="0 0 200 220"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    role="img"
    aria-label="Dancing cat"
  >
    {/* Left ear */}
    <polygon points="55,70 40,20 80,55" fill="#FF8C42" stroke="#E06E20" strokeWidth="2" />
    <polygon points="58,65 48,30 75,55" fill="#FFB88C" />

    {/* Right ear */}
    <polygon points="145,70 160,20 120,55" fill="#FF8C42" stroke="#E06E20" strokeWidth="2" />
    <polygon points="142,65 152,30 125,55" fill="#FFB88C" />

    {/* Head */}
    <ellipse cx="100" cy="80" rx="55" ry="48" fill="#FF8C42" stroke="#E06E20" strokeWidth="2" />

    {/* Face markings */}
    <ellipse cx="100" cy="85" rx="40" ry="35" fill="#FFB88C" />

    {/* Left eye */}
    <g className="cat-eye-left">
      <ellipse cx="80" cy="75" rx="10" ry="12" fill="white" />
      <ellipse cx="82" cy="75" rx="6" ry="8" fill="#2D2D2D" />
      <circle cx="84" cy="72" r="2.5" fill="white" />
    </g>

    {/* Right eye */}
    <g className="cat-eye-right">
      <ellipse cx="120" cy="75" rx="10" ry="12" fill="white" />
      <ellipse cx="118" cy="75" rx="6" ry="8" fill="#2D2D2D" />
      <circle cx="120" cy="72" r="2.5" fill="white" />
    </g>

    {/* Nose */}
    <polygon points="100,90 96,95 104,95" fill="#FF6B8A" />

    {/* Mouth */}
    <path d="M96,95 Q100,102 104,95" fill="none" stroke="#E06E20" strokeWidth="1.5" />
    <path d="M92,97 Q88,102 82,100" fill="none" stroke="#E06E20" strokeWidth="1.5" />
    <path d="M108,97 Q112,102 118,100" fill="none" stroke="#E06E20" strokeWidth="1.5" />

    {/* Whiskers */}
    <line x1="55" y1="88" x2="30" y2="82" stroke="#E06E20" strokeWidth="1.5" />
    <line x1="55" y1="93" x2="28" y2="93" stroke="#E06E20" strokeWidth="1.5" />
    <line x1="55" y1="98" x2="30" y2="104" stroke="#E06E20" strokeWidth="1.5" />
    <line x1="145" y1="88" x2="170" y2="82" stroke="#E06E20" strokeWidth="1.5" />
    <line x1="145" y1="93" x2="172" y2="93" stroke="#E06E20" strokeWidth="1.5" />
    <line x1="145" y1="98" x2="170" y2="104" stroke="#E06E20" strokeWidth="1.5" />

    {/* Body */}
    <ellipse cx="100" cy="155" rx="45" ry="50" fill="#FF8C42" stroke="#E06E20" strokeWidth="2" />
    <ellipse cx="100" cy="160" rx="32" ry="38" fill="#FFB88C" />

    {/* Left arm */}
    <path d="M60,140 Q40,155 50,175" fill="none" stroke="#FF8C42" strokeWidth="12" strokeLinecap="round" />
    <circle cx="50" cy="175" r="8" fill="#FF8C42" stroke="#E06E20" strokeWidth="1.5" />

    {/* Right arm */}
    <path d="M140,140 Q160,155 150,175" fill="none" stroke="#FF8C42" strokeWidth="12" strokeLinecap="round" />
    <circle cx="150" cy="175" r="8" fill="#FF8C42" stroke="#E06E20" strokeWidth="1.5" />

    {/* Left foot */}
    <ellipse cx="80" cy="205" rx="15" ry="8" fill="#FF8C42" stroke="#E06E20" strokeWidth="1.5" />

    {/* Right foot */}
    <ellipse cx="120" cy="205" rx="15" ry="8" fill="#FF8C42" stroke="#E06E20" strokeWidth="1.5" />

    {/* Tail */}
    <path
      d="M145,170 Q175,160 170,130 Q165,110 180,100"
      fill="none"
      stroke="#FF8C42"
      strokeWidth="8"
      strokeLinecap="round"
      className="cat-tail"
    />
  </svg>
);

export default CatSvg;
