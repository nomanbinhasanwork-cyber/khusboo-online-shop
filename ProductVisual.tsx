import React, { useState } from 'react';
import { ProductVisualType } from './shopTypes';

interface ProductVisualProps {
  type: ProductVisualType;
  colorHex: string;
  imageUrl?: string;
  alt?: string;
  className?: string;
}

function darkenHex(hex: string, amount = 0.18): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#8B7B72';
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.round(((num >> 16) & 255) * (1 - amount)));
  const g = Math.max(0, Math.round(((num >> 8) & 255) * (1 - amount)));
  const b = Math.max(0, Math.round((num & 255) * (1 - amount)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function lightenHex(hex: string, amount = 0.22): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#EFEAE4';
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.round(((num >> 16) & 255) + (255 - ((num >> 16) & 255)) * amount));
  const g = Math.min(255, Math.round(((num >> 8) & 255) + (255 - ((num >> 8) & 255)) * amount));
  const b = Math.min(255, Math.round((num & 255) + (255 - (num & 255)) * amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  type,
  colorHex,
  imageUrl,
  alt = 'Product image',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#F3EFEA] ${className}`}
      >
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center"
        />
      </div>
    );
  }

  const shade = darkenHex(colorHex, 0.22);
  const deepShade = darkenHex(colorHex, 0.36);
  const highlight = lightenHex(colorHex, 0.28);

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F6F1EC] via-[#EFE8E1] to-[#E8DFD6] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-x-10 bottom-5 h-5 rounded-full bg-[#1C1C1C]/[0.07] blur-md" />
      <svg
        viewBox="0 0 280 210"
        className="relative w-full h-full max-w-[92%] max-h-[92%] drop-shadow-[0_10px_18px_rgba(28,28,28,0.08)] transition-transform duration-300"
        fill="none"
      >
        {type === 'overshirt' && (
          <g>
            <path
              d="M95 36 L68 48 L42 118 L64 126 L80 82 L80 174 L200 174 L200 82 L216 126 L238 118 L212 48 L185 36 L160 44 C150 52 130 52 120 44 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M116 36 L140 58 L124 64 L106 44 Z" fill={highlight} stroke={deepShade} strokeWidth="1.3" />
            <path d="M164 36 L140 58 L156 64 L174 44 Z" fill={highlight} stroke={deepShade} strokeWidth="1.3" />
            <line x1="140" y1="58" x2="140" y2="174" stroke={shade} strokeWidth="1.5" />
            {[74, 96, 118, 140, 160].map((y) => (
              <circle key={y} cx="140" cy={y} r="2.6" fill={deepShade} />
            ))}
            <rect x="94" y="78" width="28" height="32" rx="2" fill={highlight} fillOpacity="0.45" stroke={shade} strokeWidth="1.2" />
            <path d="M94 86 L108 93 L122 86" stroke={shade} strokeWidth="1.2" fill="none" />
            <rect x="158" y="78" width="28" height="32" rx="2" fill={highlight} fillOpacity="0.45" stroke={shade} strokeWidth="1.2" />
            <path d="M158 86 L172 93 L186 86" stroke={shade} strokeWidth="1.2" fill="none" />
          </g>
        )}

        {type === 'midi-dress' && (
          <g>
            <path
              d="M112 26 L122 26 L126 52 L154 52 L158 26 L168 26 L174 62 L166 94 L114 94 L106 62 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <rect x="112" y="90" width="56" height="9" rx="2" fill={shade} />
            <path
              d="M112 99 L80 182 Q140 192 200 182 L168 99 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M124 99 L106 184" stroke={shade} strokeWidth="1.1" strokeOpacity="0.7" />
            <path d="M140 99 L140 187" stroke={shade} strokeWidth="1.1" strokeOpacity="0.7" />
            <path d="M156 99 L174 184" stroke={shade} strokeWidth="1.1" strokeOpacity="0.7" />
            <path d="M118 52 Q140 66 162 52" stroke={highlight} strokeWidth="1.5" fill="none" />
          </g>
        )}

        {type === 'oxford-shirt' && (
          <g>
            <path
              d="M100 34 L72 46 L52 126 L72 132 L86 82 L86 175 L194 175 L194 82 L208 132 L228 126 L208 46 L180 34 L156 42 L124 42 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M116 34 L140 54 L126 60 L110 42 Z" fill={highlight} stroke={deepShade} strokeWidth="1.2" />
            <path d="M164 34 L140 54 L154 60 L170 42 Z" fill={highlight} stroke={deepShade} strokeWidth="1.2" />
            <line x1="140" y1="54" x2="140" y2="175" stroke={shade} strokeWidth="1.2" />
            {[72, 94, 116, 138, 160].map((y) => (
              <circle key={y} cx="140" cy={y} r="2.2" fill={highlight} stroke={deepShade} strokeWidth="0.9" />
            ))}
            <rect x="155" y="76" width="24" height="27" rx="2" fill={highlight} fillOpacity="0.4" stroke={shade} strokeWidth="1.1" />
          </g>
        )}

        {type === 'lounge-trousers' && (
          <g>
            <rect x="94" y="28" width="92" height="16" rx="4" fill={shade} stroke={deepShade} strokeWidth="1.4" />
            <path d="M134 40 Q128 58 131 70" stroke={highlight} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M146 40 Q152 58 149 70" stroke={highlight} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path
              d="M94 44 L80 180 L132 180 L140 86 L148 180 L200 180 L186 44 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="108" y1="62" x2="102" y2="172" stroke={highlight} strokeWidth="1.3" strokeOpacity="0.6" />
            <line x1="172" y1="62" x2="178" y2="172" stroke={highlight} strokeWidth="1.3" strokeOpacity="0.6" />
          </g>
        )}

        {type === 'fleece-hoodie' && (
          <g>
            <path d="M108 42 Q140 16 172 42 L168 62 L112 62 Z" fill={shade} stroke={deepShade} strokeWidth="1.5" />
            <path
              d="M108 44 L70 60 L44 128 L66 136 L84 92 L84 176 L196 176 L196 92 L214 136 L236 128 L210 60 L172 44 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M114 44 Q140 68 166 44" fill={highlight} fillOpacity="0.35" stroke={deepShade} strokeWidth="1.3" />
            <line x1="130" y1="58" x2="130" y2="96" stroke={highlight} strokeWidth="2.4" strokeLinecap="round" />
            <line x1="150" y1="58" x2="150" y2="96" stroke={highlight} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M106 126 L174 126 L184 158 L96 158 Z" fill={highlight} fillOpacity="0.35" stroke={shade} strokeWidth="1.3" />
            <rect x="84" y="164" width="112" height="12" rx="2" fill={shade} fillOpacity="0.45" />
          </g>
        )}

        {type === 'cable-sweater' && (
          <g>
            <path
              d="M104 38 L70 50 L46 126 L68 134 L86 86 L86 174 L194 174 L194 86 L212 134 L234 126 L210 50 L176 38 Q140 56 104 38 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M108 38 Q140 60 172 38" fill="none" stroke={deepShade} strokeWidth="6" strokeLinecap="round" />
            <path d="M108 38 Q140 60 172 38" fill="none" stroke={highlight} strokeWidth="3" strokeLinecap="round" />
            {[114, 140, 166].map((x) => (
              <g key={x}>
                <path
                  d={`M${x} 62 C${x - 6} 74, ${x + 6} 86, ${x} 98 C${x - 6} 110, ${x + 6} 122, ${x} 134 C${x - 6} 146, ${x + 6} 158, ${x} 166`}
                  stroke={highlight}
                  strokeWidth="2.8"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d={`M${x} 62 C${x + 6} 74, ${x - 6} 86, ${x} 98 C${x + 6} 110, ${x - 6} 122, ${x} 134 C${x + 6} 146, ${x - 6} 158, ${x} 166`}
                  stroke={shade}
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>
        )}

        {type === 'beanie-scarf' && (
          <g>
            <path
              d="M84 114 Q140 94 196 114 L208 176 L170 176 L160 134 Q140 138 120 134 L110 176 L72 176 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {[76, 84, 92, 100, 108, 174, 182, 190, 198, 204].map((x) => (
              <line key={x} x1={x} y1="176" x2={x} y2="188" stroke={shade} strokeWidth="2" strokeLinecap="round" />
            ))}
            <path d="M98 94 C98 46, 182 46, 182 94 Z" fill={colorHex} stroke={deepShade} strokeWidth="1.5" />
            {[116, 128, 140, 152, 164].map((x) => (
              <path key={x} d={`M140 54 Q${x} 72 ${x} 92`} stroke={shade} strokeWidth="1.4" fill="none" />
            ))}
            <rect x="94" y="88" width="92" height="22" rx="6" fill={highlight} stroke={deepShade} strokeWidth="1.5" />
          </g>
        )}

        {type === 'puffer-jacket' && (
          <g>
            <rect x="114" y="28" width="52" height="20" rx="5" fill={shade} stroke={deepShade} strokeWidth="1.4" />
            <path
              d="M114 44 L72 56 L46 130 L72 138 L88 94 L88 176 L192 176 L192 94 L208 138 L234 130 L208 56 L166 44 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {[74, 100, 126, 152].map((y) => (
              <line key={y} x1="89" y1={y} x2="191" y2={y} stroke={deepShade} strokeWidth="1.3" strokeOpacity="0.65" />
            ))}
            <line x1="140" y1="30" x2="140" y2="176" stroke={highlight} strokeWidth="2.2" />
            <rect x="137" y="48" width="6" height="9" rx="1.5" fill={deepShade} />
          </g>
        )}

        {type === 'glow-serum' && (
          <g>
            <path d="M128 24 C128 16, 152 16, 152 24 L154 52 L126 52 Z" fill="#1C1C1C" />
            <rect x="122" y="50" width="36" height="14" rx="3" fill="#D5CEC6" stroke="#8C837A" strokeWidth="1.2" />
            <path
              d="M124 64 L156 64 L168 84 L168 172 C168 178, 162 182, 156 182 L124 182 C118 182, 112 178, 112 172 L112 84 Z"
              fill={colorHex}
              fillOpacity="0.88"
              stroke={deepShade}
              strokeWidth="1.6"
            />
            <rect x="118" y="96" width="44" height="62" rx="3" fill="#FAF7F5" stroke="#E2D9D0" strokeWidth="1" />
            <line x1="125" y1="112" x2="155" y2="112" stroke="#1C1C1C" strokeWidth="2" />
            <line x1="128" y1="122" x2="152" y2="122" stroke="#189AB4" strokeWidth="2.5" />
            <line x1="126" y1="134" x2="154" y2="134" stroke="#9B9088" strokeWidth="1.4" />
            <line x1="130" y1="142" x2="150" y2="142" stroke="#9B9088" strokeWidth="1.4" />
            <line x1="118" y1="84" x2="118" y2="168" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.55" strokeLinecap="round" />
          </g>
        )}

        {type === 'foam-cleanser' && (
          <g>
            <path d="M126 30 L164 30 L164 38 L146 38 L146 48 L134 48 L134 38 L126 38 Z" fill="#FAF7F5" stroke="#8F877F" strokeWidth="1.3" />
            <rect x="128" y="48" width="24" height="12" rx="2" fill="#E3DDD5" stroke="#8F877F" strokeWidth="1.2" />
            <rect x="104" y="60" width="72" height="122" rx="14" fill={colorHex} stroke={deepShade} strokeWidth="1.6" />
            <rect x="112" y="88" width="56" height="68" rx="4" fill="#FAF7F5" />
            <circle cx="140" cy="108" r="9" fill="#189AB4" fillOpacity="0.2" stroke="#189AB4" strokeWidth="1.5" />
            <line x1="122" y1="126" x2="158" y2="126" stroke="#1C1C1C" strokeWidth="2" />
            <line x1="126" y1="136" x2="154" y2="136" stroke="#8C837C" strokeWidth="1.5" />
            <line x1="113" y1="74" x2="113" y2="166" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.5" strokeLinecap="round" />
          </g>
        )}

        {type === 'uv-sunscreen' && (
          <g>
            <path
              d="M104 34 L176 34 L164 148 L116 148 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <rect x="104" y="34" width="72" height="10" fill={shade} />
            <rect x="120" y="148" width="40" height="28" rx="4" fill="#FAF7F5" stroke="#8C837A" strokeWidth="1.4" />
            <circle cx="140" cy="78" r="14" fill="#FAF7F5" fillOpacity="0.9" />
            <circle cx="140" cy="78" r="7" fill="#D2998C" />
            <line x1="120" y1="108" x2="160" y2="108" stroke="#1C1C1C" strokeWidth="2.2" />
            <line x1="126" y1="119" x2="154" y2="119" stroke="#189AB4" strokeWidth="2" />
          </g>
        )}

        {type === 'barrier-cream' && (
          <g>
            <rect x="86" y="64" width="108" height="26" rx="6" fill="#D2998C" stroke="#8F5E53" strokeWidth="1.5" />
            <line x1="92" y1="72" x2="188" y2="72" stroke="#FAF7F5" strokeWidth="1.4" strokeOpacity="0.5" />
            <path
              d="M84 90 L196 90 L190 164 C189 173, 182 178, 174 178 L106 178 C98 178, 91 173, 90 164 Z"
              fill={colorHex}
              stroke={deepShade}
              strokeWidth="1.6"
            />
            <rect x="102" y="110" width="76" height="44" rx="4" fill="#FAF7F5" stroke="#E2D9D0" strokeWidth="1" />
            <line x1="116" y1="126" x2="164" y2="126" stroke="#1C1C1C" strokeWidth="2" />
            <line x1="122" y1="138" x2="158" y2="138" stroke="#189AB4" strokeWidth="2" />
          </g>
        )}

        {type === 'anc-earbuds' && (
          <g>
            <rect x="88" y="66" width="104" height="96" rx="28" fill={colorHex} stroke={deepShade} strokeWidth="1.8" />
            <line x1="88" y1="104" x2="192" y2="104" stroke={deepShade} strokeWidth="1.6" />
            <rect x="122" y="100" width="36" height="6" rx="3" fill={highlight} stroke={deepShade} strokeWidth="1" />
            <circle cx="140" cy="126" r="3" fill="#189AB4" />
            <ellipse cx="114" cy="64" rx="14" ry="12" fill={highlight} stroke={deepShade} strokeWidth="1.4" />
            <rect x="118" y="70" width="8" height="24" rx="4" fill={highlight} stroke={deepShade} strokeWidth="1.2" />
            <ellipse cx="166" cy="64" rx="14" ry="12" fill={highlight} stroke={deepShade} strokeWidth="1.4" />
            <rect x="154" y="70" width="8" height="24" rx="4" fill={highlight} stroke={deepShade} strokeWidth="1.2" />
          </g>
        )}

        {type === 'desk-lamp' && (
          <g>
            <ellipse cx="136" cy="172" rx="46" ry="10" fill={colorHex} stroke={deepShade} strokeWidth="1.6" />
            <circle cx="152" cy="170" r="4" fill="#189AB4" />
            <path d="M124 166 L96 102" stroke={deepShade} strokeWidth="8" strokeLinecap="round" />
            <path d="M124 166 L96 102" stroke={colorHex} strokeWidth="5" strokeLinecap="round" />
            <circle cx="96" cy="102" r="6" fill="#D2998C" stroke={deepShade} strokeWidth="1.4" />
            <path d="M96 102 L156 54" stroke={deepShade} strokeWidth="8" strokeLinecap="round" />
            <path d="M96 102 L156 54" stroke={colorHex} strokeWidth="5" strokeLinecap="round" />
            <rect x="144" y="46" width="58" height="12" rx="6" transform="rotate(14 144 46)" fill={colorHex} stroke={deepShade} strokeWidth="1.5" />
            <polygon points="148,60 198,74 218,158 118,158" fill="#FDE68A" fillOpacity="0.22" />
          </g>
        )}

        {type === 'mini-fan' && (
          <g>
            <rect x="128" y="114" width="24" height="58" rx="10" fill={colorHex} stroke={deepShade} strokeWidth="1.6" />
            <ellipse cx="140" cy="174" rx="28" ry="7" fill={shade} stroke={deepShade} strokeWidth="1.4" />
            <circle cx="140" cy="76" r="44" fill={highlight} stroke={deepShade} strokeWidth="2.2" />
            <circle cx="140" cy="76" r="36" fill="#FAF7F5" stroke={shade} strokeWidth="1.2" />
            <path d="M140 76 C126 52, 152 42, 152 66 Z" fill={colorHex} stroke={deepShade} strokeWidth="1" />
            <path d="M140 76 C164 62, 174 88, 150 88 Z" fill={colorHex} stroke={deepShade} strokeWidth="1" />
            <path d="M140 76 C154 100, 128 110, 128 86 Z" fill={colorHex} stroke={deepShade} strokeWidth="1" />
            <path d="M140 76 C116 90, 106 64, 130 64 Z" fill={colorHex} stroke={deepShade} strokeWidth="1" />
            <circle cx="140" cy="76" r="9" fill="#189AB4" stroke={deepShade} strokeWidth="1.2" />
            <circle cx="140" cy="138" r="4.5" fill="#FAF7F5" stroke={deepShade} strokeWidth="1.2" />
          </g>
        )}

        {type === 'desk-organizer' && (
          <g>
            <rect x="48" y="114" width="184" height="58" rx="10" fill={colorHex} stroke={deepShade} strokeWidth="1.6" />
            <rect x="58" y="122" width="164" height="42" rx="6" fill={shade} fillOpacity="0.35" />
            <rect x="74" y="64" width="44" height="72" rx="7" fill="#1C1C1C" stroke="#3D3C3B" strokeWidth="1.5" />
            <rect x="79" y="70" width="34" height="58" rx="4" fill="#FAF7F5" />
            <circle cx="96" cy="96" r="8" fill="#189AB4" fillOpacity="0.25" />
            <rect x="134" y="84" width="34" height="52" rx="5" fill={highlight} stroke={deepShade} strokeWidth="1.4" />
            <line x1="146" y1="62" x2="149" y2="84" stroke="#189AB4" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="158" y1="66" x2="156" y2="84" stroke="#D2998C" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="178" y="126" width="36" height="32" rx="4" fill={highlight} fillOpacity="0.6" stroke={deepShade} strokeWidth="1.1" />
          </g>
        )}
      </svg>
    </div>
  );
};
