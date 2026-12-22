import React, { useState } from 'react';
import {
  Coins,
  Home,
  Building2,
  Briefcase,
  Landmark,
  Factory,
  Warehouse,
  MapPin,
  Hammer,
  RefreshCw,
  TrendingUp,
  Cog,
  Cpu,
  Package,
  Layers,
  PieChart,
  ShieldCheck,
  FileText,
  Globe2,
  Network,
} from 'lucide-react';
import { LoanProduct } from '../types';
import { getBundledProductImage } from '../config/productVisuals';

interface ProductVisualProps {
  product: LoanProduct;
  adminOverrideUrl?: string;
  adminOverrideAlt?: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Coins,
  Home,
  Building2,
  Briefcase,
  Landmark,
  Factory,
  Warehouse,
  MapPin,
  Hammer,
  RefreshCw,
  TrendingUp,
  Cog,
  Cpu,
  Package,
  Layers,
  PieChart,
  ShieldCheck,
  FileText,
  Globe2,
  Network,
};

/**
 * Unique, bespoke 16:9 architectural editorial artwork per product ID for slots
 * without a bundled AI photo asset yet. Never reuses a photograph across products.
 */
const EditorialProductIllustration: React.FC<{ product: LoanProduct }> = ({ product }) => {
  const Icon = ICON_MAP[product.iconName] || Coins;

  // Distinct geometric motif per product category/facility
  const motifConfig: Record<
    string,
    { bg: string; accent: string; secondary: string; renderArt: () => React.ReactNode }
  > = {
    'cash-credit': {
      bg: '#13314F',
      accent: '#D5A33A',
      secondary: '#2BAE9B',
      renderArt: () => (
        <g opacity="0.92">
          <circle cx="490" cy="180" r="118" stroke="#D5A33A" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.55" />
          <circle cx="490" cy="180" r="82" fill="#1C466E" stroke="#D5A33A" strokeWidth="2" />
          <path d="M448 180 A42 42 0 1 1 516 212" stroke="#2BAE9B" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M518 202 L516 214 L504 212" stroke="#2BAE9B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M532 180 A42 42 0 1 1 464 148" stroke="#D5A33A" strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect x="48" y="232" width="38" height="68" rx="4" fill="#1C466E" stroke="#FFFDF8" strokeOpacity="0.18" />
          <rect x="98" y="198" width="38" height="102" rx="4" fill="#244C73" stroke="#D5A33A" strokeOpacity="0.45" />
          <rect x="148" y="156" width="38" height="144" rx="4" fill="#2BAE9B" opacity="0.8" />
          <rect x="198" y="122" width="38" height="178" rx="4" fill="#D5A33A" opacity="0.9" />
          <line x1="40" y1="300" x2="260" y2="300" stroke="#FFFDF8" strokeOpacity="0.28" strokeWidth="2" />
        </g>
      ),
    },
    overdraft: {
      bg: '#0F2A44',
      accent: '#2BAE9B',
      secondary: '#D5A33A',
      renderArt: () => (
        <g opacity="0.92">
          <path d="M40 245 Q150 220 250 185 T455 128 T600 92" stroke="#2BAE9B" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M40 245 Q150 220 250 185 T455 128 T600 92 L600 320 L40 320 Z" fill="#2BAE9B" opacity="0.14" />
          <line x1="40" y1="180" x2="600" y2="180" stroke="#D5A33A" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.7" />
          <rect x="370" y="152" width="196" height="122" rx="14" fill="#173B5E" stroke="#D5A33A" strokeWidth="1.5" />
          <rect x="394" y="182" width="64" height="10" rx="5" fill="#D5A33A" opacity="0.85" />
          <rect x="394" y="206" width="144" height="8" rx="4" fill="#FFFDF8" opacity="0.2" />
          <rect x="394" y="224" width="112" height="8" rx="4" fill="#2BAE9B" opacity="0.65" />
          <circle cx="534" cy="187" r="10" fill="#2BAE9B" opacity="0.85" />
          <circle cx="455" cy="128" r="7" fill="#FFFDF8" stroke="#2BAE9B" strokeWidth="3" />
        </g>
      ),
    },
    'bill-discounting': {
      bg: '#163554',
      accent: '#D5A33A',
      secondary: '#2BAE9B',
      renderArt: () => (
        <g opacity="0.92">
          <rect x="190" y="62" width="195" height="236" rx="10" fill="#FFFDF8" opacity="0.12" transform="rotate(-6 190 62)" />
          <rect x="240" y="54" width="215" height="252" rx="12" fill="#FFFDF8" opacity="0.96" />
          <rect x="268" y="84" width="90" height="12" rx="4" fill="#173B5E" />
          <rect x="268" y="110" width="158" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="268" y="130" width="128" height="7" rx="3.5" fill="#CBD5E1" />
          <line x1="268" y1="158" x2="426" y2="158" stroke="#E8E2D5" strokeWidth="2" />
          <rect x="268" y="176" width="112" height="7" rx="3.5" fill="#E2E8F0" />
          <rect x="396" y="176" width="30" height="7" rx="3.5" fill="#173B5E" />
          <rect x="268" y="198" width="96" height="7" rx="3.5" fill="#E2E8F0" />
          <rect x="396" y="198" width="30" height="7" rx="3.5" fill="#173B5E" />
          <rect x="268" y="236" width="158" height="40" rx="8" fill="#FBF7EE" stroke="#D5A33A" strokeWidth="1.5" />
          <circle cx="482" cy="184" r="34" fill="#2BAE9B" />
          <path d="M467 184 L478 195 L498 173" stroke="#FFFDF8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      ),
    },
    pcfc: {
      bg: '#0E2942',
      accent: '#D5A33A',
      secondary: '#2BAE9B',
      renderArt: () => (
        <g opacity="0.92">
          <circle cx="470" cy="148" r="102" fill="none" stroke="#FFFDF8" strokeOpacity="0.16" strokeWidth="1.5" />
          <ellipse cx="470" cy="148" rx="46" ry="102" fill="none" stroke="#FFFDF8" strokeOpacity="0.16" strokeWidth="1.5" />
          <line x1="368" y1="148" x2="572" y2="148" stroke="#FFFDF8" strokeOpacity="0.16" strokeWidth="1.5" />
          <path d="M380 110 Q470 86 560 110" stroke="#D5A33A" strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M380 186 Q470 210 560 186" stroke="#D5A33A" strokeWidth="1.5" fill="none" opacity="0.6" />
          <rect x="70" y="182" width="84" height="44" rx="4" fill="#D5A33A" opacity="0.9" />
          <rect x="162" y="182" width="84" height="44" rx="4" fill="#2BAE9B" opacity="0.88" />
          <rect x="116" y="132" width="84" height="44" rx="4" fill="#FFFDF8" opacity="0.88" />
          <rect x="208" y="132" width="58" height="44" rx="4" fill="#244C73" stroke="#D5A33A" strokeOpacity="0.6" />
          <path d="M38 232 L338 232 L310 278 L64 278 Z" fill="#173B5E" stroke="#D5A33A" strokeWidth="2" />
          <path d="M24 294 Q88 282 152 294 T280 294 T408 294 T536 294 T620 294" stroke="#2BAE9B" strokeWidth="3" fill="none" opacity="0.65" />
        </g>
      ),
    },
    'bank-guarantee': {
      bg: '#173B5E',
      accent: '#D5A33A',
      secondary: '#FFFDF8',
      renderArt: () => (
        <g opacity="0.92">
          <rect x="206" y="54" width="228" height="254" rx="14" fill="#FFFDF8" opacity="0.96" />
          <rect x="234" y="88" width="172" height="10" rx="5" fill="#173B5E" />
          <rect x="234" y="114" width="140" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="234" y="132" width="160" height="7" rx="3.5" fill="#CBD5E1" />
          <rect x="234" y="150" width="118" height="7" rx="3.5" fill="#CBD5E1" />
          <path d="M238 228 Q262 204 282 224 T326 218" stroke="#173B5E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <line x1="234" y1="244" x2="328" y2="244" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M388 188 L434 206 L434 242 C434 272 414 290 388 300 C362 290 342 272 342 242 L342 206 Z" fill="#D5A33A" />
          <path d="M388 202 L422 215 L422 241 C422 264 407 279 388 287 C369 279 354 264 354 241 L354 215 Z" fill="#173B5E" />
          <path d="M374 243 L384 253 L404 231" stroke="#D5A33A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      ),
    },
    'channel-financing': {
      bg: '#122E49',
      accent: '#D5A33A',
      secondary: '#2BAE9B',
      renderArt: () => (
        <g opacity="0.92">
          <line x1="320" y1="158" x2="152" y2="96" stroke="#D5A33A" strokeWidth="2.5" strokeDasharray="6 6" />
          <line x1="320" y1="158" x2="488" y2="96" stroke="#2BAE9B" strokeWidth="2.5" strokeDasharray="6 6" />
          <line x1="320" y1="158" x2="148" y2="246" stroke="#2BAE9B" strokeWidth="2.5" strokeDasharray="6 6" />
          <line x1="320" y1="158" x2="492" y2="246" stroke="#D5A33A" strokeWidth="2.5" strokeDasharray="6 6" />
          <line x1="152" y1="96" x2="488" y2="96" stroke="#FFFDF8" strokeOpacity="0.18" strokeWidth="1.5" />
          <line x1="148" y1="246" x2="492" y2="246" stroke="#FFFDF8" strokeOpacity="0.18" strokeWidth="1.5" />
          <rect x="268" y="106" width="104" height="104" rx="22" fill="#D5A33A" />
          <rect x="284" y="122" width="72" height="72" rx="14" fill="#173B5E" />
          <circle cx="152" cy="96" r="28" fill="#1C466E" stroke="#D5A33A" strokeWidth="2" />
          <circle cx="488" cy="96" r="28" fill="#1C466E" stroke="#2BAE9B" strokeWidth="2" />
          <circle cx="148" cy="246" r="28" fill="#1C466E" stroke="#2BAE9B" strokeWidth="2" />
          <circle cx="492" cy="246" r="28" fill="#1C466E" stroke="#D5A33A" strokeWidth="2" />
        </g>
      ),
    },
  };

  const preset = motifConfig[product.id];

  // Fallback distinct color shifts for secondary catalog items
  const paletteIndex = product.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 4;
  const palettes = [
    { bg: '#13314F', ring: '#D5A33A', bar: '#2BAE9B' },
    { bg: '#173B5E', ring: '#2BAE9B', bar: '#D5A33A' },
    { bg: '#0F263D', ring: '#D5A33A', bar: '#FFFDF8' },
    { bg: '#1B4366', ring: '#2BAE9B', bar: '#D5A33A' },
  ];
  const p = palettes[paletteIndex];

  return (
    <div
      className="relative w-full h-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: preset?.bg || p.bg }}
      role="img"
      aria-label={product.imageAlt || `${product.name} illustration`}
    >
      {/* Subtle architectural grid lines */}
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${product.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFDF8" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#grid-${product.id})`} />
        {preset ? (
          preset.renderArt()
        ) : (
          <g>
            <circle cx="510" cy="95" r="110" stroke={p.ring} strokeOpacity="0.32" strokeWidth="1.5" fill="none" />
            <circle cx="510" cy="95" r="70" fill={p.ring} fillOpacity="0.1" />
            <path d="M0 300 L180 220 L340 260 L500 175 L640 220 L640 360 L0 360 Z" fill={p.bar} fillOpacity="0.12" />
            <line x1="48" y1="304" x2="220" y2="304" stroke={p.ring} strokeWidth="2.5" strokeOpacity="0.65" />
          </g>
        )}
      </svg>

      {/* Center or bottom-left icon mark */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F263D]/80 via-[#0F263D]/10 to-transparent pointer-events-none" />
      <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-[#FFFDF8]/12 border border-[#FFFDF8]/20 backdrop-blur-sm flex items-center justify-center text-[#D5A33A]">
        <Icon className="w-5 h-5" />
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#FAF3DE]/80 truncate">
            {product.isFacility ? 'Working Capital Facility' : `${product.category} Solution`}
          </p>
          <p className="text-sm font-bold text-[#FFFDF8] leading-snug truncate">
            {product.name}
          </p>
        </div>
      </div>
    </div>
  );
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  adminOverrideUrl,
  adminOverrideAlt,
  className = '',
  aspectClassName = 'aspect-video',
  priority = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const bundled = getBundledProductImage(product.id);
  const resolvedUrl = adminOverrideUrl || product.imageUrl || bundled?.url || '';
  const resolvedAlt =
    adminOverrideAlt ||
    product.imageAlt ||
    bundled?.alt ||
    `${product.name} - Capitabee Financial Services`;

  const showPhoto = Boolean(resolvedUrl) && !imgFailed;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#173B5E] ${aspectClassName} ${className}`}
    >
      {showPhoto ? (
        <>
          <img
            src={resolvedUrl}
            alt={resolvedAlt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F263D]/45 via-transparent to-transparent pointer-events-none" />
        </>
      ) : (
        <EditorialProductIllustration product={product} />
      )}
    </div>
  );
};
