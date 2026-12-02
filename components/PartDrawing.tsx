type Props = { kind: string; className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const thin = { ...stroke, strokeWidth: 0.9 };

export function PartDrawing({ kind, className }: Props) {
  return (
    <svg
      viewBox="0 0 200 140"
      className={className}
      role="img"
      aria-label="Technical drawing"
      preserveAspectRatio="xMidYMid meet"
    >
      <g opacity="0.22" stroke="currentColor" strokeWidth="0.6">
        <path d="M18 118V118.01M18 118H182M14 118h8" />
        <path d="M182 24v94M178 24h8M178 118h8" />
      </g>
      {render(kind)}
    </svg>
  );
}

function render(kind: string) {
  switch (kind) {
    case "bearing":
      return (
        <g {...stroke}>
          <circle cx="100" cy="68" r="46" />
          <circle cx="100" cy="68" r="34" strokeDasharray="4 4" {...thin} />
          <circle cx="100" cy="68" r="15" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <circle
                key={angle}
                cx={100 + Math.cos(rad) * 42}
                cy={68 + Math.sin(rad) * 42}
                r="4.6"
              />
            );
          })}
          <path d="M100 14v104M46 68h108" {...thin} strokeDasharray="2 6" />
        </g>
      );
    case "bolt":
      return (
        <g {...stroke}>
          <path d="M38 52l16-9 16 9v32l-16 9-16-9z" />
          <path d="M54 43v50M70 62h88v12H70z" />
          {Array.from({ length: 12 }).map((_, index) => (
            <path key={index} d={`M${74 + index * 7} 64l-4 8`} {...thin} />
          ))}
          <path d="M70 58h86v20H70z" {...thin} strokeDasharray="3 5" />
        </g>
      );
    case "valve":
      return (
        <g {...stroke}>
          <path d="M84 46h32v44H84z" />
          <circle cx="100" cy="68" r="13" />
          <path d="M100 46V30" />
          <ellipse cx="100" cy="26" rx="16" ry="5" />
          <path d="M70 58h14v20H70zM116 58h14v20h-14z" />
          <path d="M56 62h14v12H56zM130 62h14v12h-14z" />
          <path d="M40 68h16M144 68h16" {...thin} />
        </g>
      );
    case "gear":
      return (
        <g {...stroke}>
          <circle cx="100" cy="68" r="34" />
          <circle cx="100" cy="68" r="13" />
          {Array.from({ length: 16 }).map((_, index) => {
            const angle = (index * Math.PI * 2) / 16;
            const x1 = 100 + Math.cos(angle) * 34;
            const y1 = 68 + Math.sin(angle) * 34;
            const x2 = 100 + Math.cos(angle) * 44;
            const y2 = 68 + Math.sin(angle) * 44;
            return <path key={index} d={`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`} />;
          })}
          <path d="M100 24v88M56 68h88" {...thin} strokeDasharray="2 6" />
        </g>
      );
    case "motor":
      return (
        <g {...stroke}>
          <rect x="52" y="46" width="92" height="44" rx="5" />
          {Array.from({ length: 11 }).map((_, index) => (
            <path key={index} d={`M${62 + index * 8} 50v36`} {...thin} />
          ))}
          <rect x="78" y="34" width="34" height="12" rx="2" />
          <path d="M144 60h18v16h-18z" />
          <path d="M144 68h22" {...thin} />
          <path d="M60 90v14h22V90M116 90v14h22V90" />
          <path d="M56 118h92" {...thin} strokeDasharray="2 6" />
        </g>
      );
    case "sensor":
      return (
        <g {...stroke}>
          <rect x="58" y="52" width="64" height="32" rx="4" />
          <path d="M58 56v24" {...thin} />
          {Array.from({ length: 9 }).map((_, index) => (
            <path key={index} d={`M${68 + index * 6} 52v32`} {...thin} strokeDasharray="2 3" />
          ))}
          <path d="M122 60h18v16h-18z" />
          <path d="M140 68c14 0 16 10 26 10" {...thin} />
          <path d="M44 52v32M40 52h8M40 84h8" {...thin} />
          <path d="M34 68h8" {...thin} strokeDasharray="2 4" />
        </g>
      );
    case "tool":
      return (
        <g {...stroke}>
          <rect x="30" y="60" width="46" height="18" rx="2" />
          <path d="M76 54h62l14 15-14 15H76z" />
          {Array.from({ length: 6 }).map((_, index) => (
            <path key={index} d={`M${86 + index * 9} 54l-8 30`} {...thin} />
          ))}
          <path d="M76 66h62M76 76h62" {...thin} strokeDasharray="2 4" />
        </g>
      );
    case "cylinder":
      return (
        <g {...stroke}>
          <rect x="42" y="48" width="82" height="40" rx="3" />
          <path d="M42 54v28M124 54v28" {...thin} />
          <path d="M124 62h34v12h-34z" />
          <circle cx="56" cy="48" r="3.4" />
          <circle cx="108" cy="88" r="3.4" />
          <path d="M34 68h24" {...thin} strokeDasharray="2 5" />
          <path d="M158 68h12" {...thin} />
        </g>
      );
    default:
      return (
        <g {...stroke}>
          <rect x="62" y="40" width="76" height="56" rx="2" />
          <path d="M62 48v-8h8M138 48v-8h-8M62 88v8h8M138 88v8h-8" />
          <circle cx="100" cy="68" r="18" {...thin} />
          <path d="M100 50v-10M100 96v-10M82 68H72M128 68h-10" {...thin} />
        </g>
      );
  }
}
