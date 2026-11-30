export function CoffeeBeanPattern({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="120"
        cy="120"
        r="96"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="120"
        cy="120"
        r="68"
        stroke="currentColor"
        strokeOpacity="0.1"
        strokeWidth="1"
      />
      {/* Stylized minimal coffee bean */}
      <g transform="translate(86, 74) rotate(-18 34 46)">
        <ellipse
          cx="34"
          cy="46"
          rx="28"
          ry="40"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M34 8C25 28 43 64 34 84"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
