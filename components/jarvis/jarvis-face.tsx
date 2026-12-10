export type JarvisExpression = "neutral" | "happy" | "annoyed" | "confused" | "surprised" | "thinking" | "sleeping" | "identity";

export function JarvisFace({ expression }: { expression: JarvisExpression }) {
  const face = {
    neutral: <><path d="M35 36h7v7h-7zm23 0h7v7h-7z" fill="currentColor" /><path d="M44 51h12" /></>,
    happy: <><path d="m34 41 4-5 5 5m14 0 5-5 4 5M42 49l5 5h7l5-5" /></>,
    annoyed: <><path d="m33 34 11 4m12 0 11-4M36 41h6m17 0h6M44 53h14" /></>,
    confused: <><path d="m33 34 11-3m14 6h8M36 41h5m18 3h5M43 54l6-4 7 3" /><path d="M72 23h5v5h-3v3m0 4v1" /></>,
    surprised: <><path d="M36 34h5v10h-5zm24 0h5v10h-5z" fill="currentColor" /><path d="M47 49h8v9h-8z" /></>,
    thinking: <><path d="M34 40h9m15-5h7v7h-7M44 53h10m14 7h1m5 0h1m5 0h1" /></>,
    sleeping: <><path d="m33 41 5 3 6-3m13 0 5 3 5-3M47 53h7" /></>,
    identity: <text x="50" y="47" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="bold" fontSize="12" letterSpacing="1">JARVIS</text>,
  }[expression];
  return <svg viewBox="0 0 100 114" fill="none" aria-hidden="true">
    <ellipse cx="50" cy="108" rx="23" ry="4" fill="#0b1120" opacity=".25" className="null-shadow" />
    <g className="null-body">
      <g className="null-antenna"><path d="M50 20V10h9V6" stroke="#88acae" strokeWidth="3" /><rect x="55" y="2" width="8" height="6" rx="1" fill="#64e8cb" /></g>
      <path d="M31 77H21v13h8m40-13h10v13h-8" stroke="#647987" strokeWidth="6" strokeLinejoin="bevel" />
      <path d="M40 86v13h-7m27-13v13h7" stroke="#647987" strokeWidth="6" />
      <path d="M33 65h34v22l-7 6H40l-7-6z" fill="#203448" stroke="#8da9ae" strokeWidth="2" />
      <path d="M42 78h16" stroke="#64e8cb" strokeWidth="3" /><path d="M43 85h5m4 0h5" stroke="#7e969e" strokeWidth="2" />
      <g className="null-head"><path d="M20 21h60l7 7v31l-7 8H20l-7-8V28z" fill="#233448" stroke="#9db8bc" strokeWidth="2" />
        <path d="M23 27h54l4 4v23l-5 6H24l-5-6V31z" fill="#091c27" stroke="#42636b" />
        <path d="M23 31h54M23 56h54" stroke="#64e8cb" opacity=".08" />
        <g className="null-face" key={expression} stroke="#64e8cb" color="#64e8cb" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="bevel">{face}</g>
        <path d="M15 33v19m70-19v19" stroke="#64e8cb" opacity=".5" strokeWidth="2" />
      </g>
    </g>
    {expression === "sleeping" && <g className="null-zzz" fill="#64e8cb" fontFamily="monospace" fontSize="12"><text x="81" y="18">z</text><text x="89" y="10">z</text></g>}
  </svg>;
}
