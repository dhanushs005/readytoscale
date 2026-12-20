export function BrandLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#059669" />
      <path
        d="M11 26.5V21.5M17 26.5V17.5M23 26.5V13.5"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M29.5 11.5C24.5 11.5 22 14.5 22 19C26.5 19 29.5 16.5 29.5 11.5Z"
        fill="#FBBF24"
      />
    </svg>
  );
}

export function ProductStudioVisual({ productId = 'natural-dish-wash', selectedWeight = '250g' }) {
  if (productId === 'dish-wash-refill-1l') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <svg viewBox="0 0 260 220" fill="none" className="w-full max-w-[210px] h-auto drop-shadow-sm">
          <ellipse cx="130" cy="198" rx="74" ry="9" className="fill-stone-300/70 dark:fill-black/45" />
          {/* Spout */}
          <rect x="116" y="24" width="28" height="16" rx="4" fill="#1C1917" />
          <rect x="122" y="38" width="16" height="10" fill="#164E33" />
          {/* Pouch body */}
          <path
            d="M72 56C72 48 80 44 92 44H168C180 44 188 48 188 56L198 176C199 186 190 194 178 194H82C70 194 61 186 62 176L72 56Z"
            fill="#164E33"
            stroke="#228B54"
            strokeWidth="2"
          />
          <rect x="84" y="68" width="92" height="96" rx="10" fill="#ECFDF5" />
          <rect x="84" y="68" width="92" height="8" fill="#84CC16" />
          <circle cx="130" cy="98" r="13" fill="#164E33" />
          <path d="M130 90C125 94 123 98 123 101C123 104.5 126 107 130 107C134 107 137 104.5 137 101C137 98 135 94 130 90Z" fill="#BEF264" />
          <text x="130" y="128" textAnchor="middle" fill="#164E33" fontSize="11" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            ECO REFILL
          </text>
          <text x="130" y="143" textAnchor="middle" fill="#3F6212" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            1 LITRE POUCH
          </text>
          <text x="130" y="156" textAnchor="middle" fill="#57534E" fontSize="8" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            70% LESS PLASTIC
          </text>
        </svg>
      </div>
    );
  }

  if (productId === 'kitchen-surface-spray') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <svg viewBox="0 0 260 220" fill="none" className="w-full max-w-[205px] h-auto drop-shadow-sm">
          <ellipse cx="130" cy="198" rx="64" ry="9" className="fill-stone-300/70 dark:fill-black/45" />
          {/* Trigger sprayer */}
          <path d="M112 24H156C160 24 164 28 164 32V38H126L114 48H106L112 36V24Z" fill="#1C1917" />
          <rect x="118" y="38" width="24" height="14" rx="3" fill="#D97706" />
          {/* Spray Bottle */}
          <path
            d="M96 66C96 56 108 52 118 52H142C152 52 164 56 164 66V180C164 188 158 194 150 194H110C102 194 96 188 96 180V66Z"
            fill="#14532D"
            stroke="#4ADE80"
            strokeWidth="1.5"
          />
          <rect x="102" y="82" width="56" height="90" rx="8" fill="#FFFBEB" />
          <rect x="102" y="82" width="56" height="7" fill="#F59E0B" />
          <text x="130" y="112" textAnchor="middle" fill="#14532D" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            KITCHEN
          </text>
          <text x="130" y="126" textAnchor="middle" fill="#14532D" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            SURFACE
          </text>
          <text x="130" y="140" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            SPRAY
          </text>
          <rect x="112" y="150" width="36" height="13" rx="6.5" fill="#14532D" />
          <text x="130" y="159.5" textAnchor="middle" fill="#FEF3C7" fontSize="8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            500ml
          </text>
        </svg>
      </div>
    );
  }

  if (productId === 'coir-scrub-pack') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <svg viewBox="0 0 260 220" fill="none" className="w-full max-w-[215px] h-auto drop-shadow-sm">
          <ellipse cx="130" cy="194" rx="82" ry="9" className="fill-stone-300/70 dark:fill-black/45" />
          {/* 3 stacked natural coir pads */}
          <rect x="58" y="118" width="132" height="58" rx="14" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <rect x="70" y="84" width="132" height="58" rx="14" fill="#B45309" stroke="#92400E" strokeWidth="2" />
          <rect x="62" y="52" width="132" height="58" rx="14" fill="#D97706" stroke="#B45309" strokeWidth="2" />
          {/* Kraft Paper Sleeve */}
          <rect x="104" y="48" width="48" height="132" rx="6" fill="#FAF9F6" stroke="#D6D3D1" strokeWidth="1.5" />
          <text x="128" y="96" textAnchor="middle" fill="#164E33" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            COIR
          </text>
          <text x="128" y="110" textAnchor="middle" fill="#164E33" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            SCRUB
          </text>
          <rect x="110" y="122" width="36" height="14" rx="7" fill="#164E33" />
          <text x="128" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            3 PACK
          </text>
        </svg>
      </div>
    );
  }

  if (productId === 'starter-kitchen-bundle') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <svg viewBox="0 0 280 220" fill="none" className="w-full max-w-[235px] h-auto drop-shadow-sm">
          <ellipse cx="140" cy="198" rx="98" ry="10" className="fill-stone-300/70 dark:fill-black/45" />
          {/* Tub */}
          <rect x="44" y="86" width="84" height="104" rx="12" fill="#164E33" />
          <rect x="40" y="76" width="92" height="16" rx="6" fill="#0D281B" />
          <rect x="52" y="106" width="68" height="68" rx="6" fill="#ECFDF5" />
          <text x="86" y="136" textAnchor="middle" fill="#164E33" fontSize="9.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            DISH WASH
          </text>
          <text x="86" y="150" textAnchor="middle" fill="#15803D" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            500g
          </text>
          {/* Spray */}
          <path d="M138 38H168V48H146L138 38Z" fill="#1C1917" />
          <rect x="136" y="54" width="44" height="136" rx="10" fill="#14532D" stroke="#4ADE80" strokeWidth="1.5" />
          <rect x="141" y="78" width="34" height="86" rx="5" fill="#FFFBEB" />
          <text x="158" y="122" textAnchor="middle" fill="#B45309" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            SPRAY
          </text>
          {/* Coir pads */}
          <rect x="184" y="138" width="56" height="52" rx="10" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <rect x="196" y="136" width="32" height="56" rx="4" fill="#FAF9F6" />
          <text x="212" y="167" textAnchor="middle" fill="#164E33" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            ×3
          </text>
        </svg>
      </div>
    );
  }

  if (productId === 'dish-wash-twin-combo') {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none">
        <svg viewBox="0 0 280 220" fill="none" className="w-full max-w-[235px] h-auto drop-shadow-sm">
          <ellipse cx="140" cy="198" rx="92" ry="10" className="fill-stone-300/70 dark:fill-black/45" />
          {/* Left 500g Tub */}
          <g transform="translate(-14, 0)">
            <rect x="52" y="78" width="96" height="114" rx="12" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="2" />
            <rect x="48" y="66" width="104" height="18" rx="6" fill="#164E33" />
            <rect x="58" y="94" width="84" height="86" rx="8" fill="#164E33" />
            <rect x="58" y="94" width="84" height="6" fill="#84CC16" />
            <text x="100" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              DISH WASH
            </text>
            <text x="100" y="154" textAnchor="middle" fill="#A7F3D0" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              500g
            </text>
          </g>
          {/* Right 500g Tub */}
          <g transform="translate(88, 6)">
            <rect x="52" y="78" width="96" height="114" rx="12" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="2" />
            <rect x="48" y="66" width="104" height="18" rx="6" fill="#164E33" />
            <rect x="58" y="94" width="84" height="86" rx="8" fill="#164E33" />
            <rect x="58" y="94" width="84" height="6" fill="#FBBF24" />
            <text x="100" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              DISH WASH
            </text>
            <text x="100" y="154" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
              500g × 2
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // Default: Flagship Natural Dish Wash (250g bottle + 500g tub)
  const isValuePack = selectedWeight === '500g';

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <div
        className="absolute w-44 h-44 rounded-full bg-brand-200/40 dark:bg-emerald-500/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 360 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full max-w-[230px] h-auto drop-shadow-sm"
        role="img"
        aria-label={`Natural Dish Wash ${selectedWeight} bottle and refill tub`}
      >
        <ellipse cx="180" cy="274" rx="116" ry="11" className="fill-stone-300/70 dark:fill-black/45" />

        <g className={`transition-opacity duration-300 ${isValuePack ? 'opacity-100' : 'opacity-75'}`}>
          <rect
            x="56"
            y="102"
            width="136"
            height="164"
            rx="16"
            className="fill-white dark:fill-stone-200 stroke-stone-300 dark:stroke-stone-500"
            strokeWidth="2"
          />
          <rect x="52" y="86" width="144" height="22" rx="8" fill="#164E33" />
          <rect x="64" y="124" width="120" height="122" rx="10" fill="#164E33" />
          <rect x="64" y="124" width="120" height="7" fill="#84CC16" />
          <rect x="64" y="239" width="120" height="7" fill="#84CC16" />
          <circle cx="124" cy="158" r="13" fill="#ECFDF5" />
          <path
            d="M124 150C124 150 117 155 117 160C117 163.8 120.1 166 124 166C127.9 166 131 163.8 131 160C131 155 124 150 124 150Z"
            fill="#164E33"
          />
          <text x="124" y="190" textAnchor="middle" fill="#D9F99D" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Natural
          </text>
          <text x="124" y="206" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" letterSpacing="0.06em" fontFamily="Plus Jakarta Sans, sans-serif">
            DISH WASH
          </text>
          <text x="124" y="224" textAnchor="middle" fill="#A7F3D0" fontSize="9" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            500g VALUE TUB
          </text>
        </g>

        <g className={`transition-transform duration-300 ${!isValuePack ? 'translate-y-[-4px]' : 'translate-y-0'}`}>
          <rect x="234" y="36" width="22" height="16" rx="4" fill="#1C1917" />
          <path d="M220 36H268C271 36 273 38 273 41V44H234V36H220Z" fill="#292524" />
          <rect x="229" y="52" width="32" height="14" rx="4" fill="#164E33" />
          <path
            d="M210 86C210 72 222 66 232 66H258C268 66 280 72 280 86V254C280 262.8 272.8 270 264 270H226C217.2 270 210 262.8 210 254V86Z"
            fill="#0D281B"
            stroke="#1F6B46"
            strokeWidth="2"
          />
          <rect x="213" y="108" width="64" height="140" rx="4" fill="#164E33" />
          <rect x="213" y="108" width="64" height="6" fill="#84CC16" />
          <rect x="213" y="242" width="64" height="6" fill="#84CC16" />
          <rect x="229" y="120" width="32" height="20" rx="4" fill="#FFFFFF" />
          <path
            d="M245 124C242 127 240 129.5 240 132C240 134.5 242.2 136 245 136C247.8 136 250 134.5 250 132C250 129.5 248 127 245 124Z"
            fill="#164E33"
          />
          <text x="245" y="160" textAnchor="middle" fill="#D9F99D" fontSize="9" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Natural
          </text>
          <text x="245" y="178" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800" letterSpacing="0.04em" fontFamily="Plus Jakarta Sans, sans-serif">
            DISH
          </text>
          <text x="245" y="192" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800" letterSpacing="0.04em" fontFamily="Plus Jakarta Sans, sans-serif">
            WASH
          </text>
          <text x="245" y="210" textAnchor="middle" fill="#A7F3D0" fontSize="8.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            CITRUS BURST
          </text>
          <rect x="225" y="220" width="40" height="14" rx="7" fill="#0B2418" />
          <text x="245" y="230" textAnchor="middle" fill="#86EFAC" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {selectedWeight}
          </text>
        </g>
      </svg>
    </div>
  );
}

export function GalleryIllustration({ variant = 'formulation' }) {
  if (variant === 'citrus') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="220" className="fill-[#F3F6EE] dark:fill-[#1A241E]" />
        <circle cx="160" cy="110" r="68" fill="#D9F99D" fillOpacity="0.45" />
        <circle cx="160" cy="110" r="46" fill="#BEF264" stroke="#65A30D" strokeWidth="4" />
        <circle cx="160" cy="110" r="34" fill="#FEF08A" />
        <path
          d="M160 76V144M126 110H194M136 86L184 134M184 86L136 134"
          stroke="#84CC16"
          strokeWidth="3"
        />
        <circle cx="160" cy="110" r="5" fill="#FEF9C3" />
      </svg>
    );
  }

  if (variant === 'packaging') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="220" className="fill-[#EEF4F0] dark:fill-[#17211C]" />
        <rect x="82" y="54" width="76" height="118" rx="12" fill="#164E33" />
        <rect x="102" y="40" width="36" height="18" rx="4" fill="#113D28" />
        <rect x="94" y="88" width="52" height="54" rx="6" fill="#FAF9F6" />
        <path
          d="M120 100C114 106 111 111 111 116C111 121 115 125 120 125C125 125 129 121 129 116C129 111 126 106 120 100Z"
          fill="#164E33"
        />
        <rect x="174" y="80" width="66" height="92" rx="12" fill="#26784B" />
        <rect x="170" y="70" width="74" height="16" rx="6" fill="#113D28" />
        <rect x="184" y="102" width="46" height="44" rx="6" fill="#D9F99D" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="220" className="fill-[#F3F2EE] dark:fill-[#1C211E]" />
      <circle cx="160" cy="110" r="74" className="fill-brand-100 dark:fill-emerald-950/60" />
      <path
        d="M160 54C160 54 116 88 116 124C116 148.3 135.7 168 160 168C184.3 168 204 148.3 204 124C204 88 160 54 160 54Z"
        fill="#164E33"
      />
      <path
        d="M160 88V150M160 116L178 100M160 130L142 114"
        stroke="#86EFAC"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
