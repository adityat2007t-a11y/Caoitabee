/**
 * Client-only registry mapping individual product IDs to their Vite-bundled
 * AI-generated 16:9 image assets.
 *
 * IMPORTANT: Do NOT import this module in server.ts or any server-side file,
 * because Node/tsx cannot import static .jpg assets.
 */
import workingCapitalImg from '../assets/images/product_working_capital_1797934724751.jpg';
import homeLoanImg from '../assets/images/product_home_loan_1797934726921.jpg';
import lapImg from '../assets/images/product_lap_1797934726899.jpg';
import businessLoanImg from '../assets/images/product_business_loan_1797934726657.jpg';
import commercialFinanceImg from '../assets/images/product_commercial_finance_1797934728381.jpg';
import industrialFinanceImg from '../assets/images/product_industrial_finance_1797934729636.jpg';

export interface ProductVisualAsset {
  url: string;
  alt: string;
  source: 'ai-generated';
}

/**
 * Distinct AI-generated 16:9 photographic assets stored inside /src/assets/images/.
 * Every entry maps strictly 1:1 to a single product ID (zero image reuse).
 */
export const AI_PRODUCT_IMAGES: Record<string, ProductVisualAsset> = {
  'working-capital': {
    url: workingCapitalImg,
    alt: 'Indian business owner reviewing cash flow statements in a sunlit Mumbai office',
    source: 'ai-generated',
  },
  'home-loan': {
    url: homeLoanImg,
    alt: 'Modern luxury Indian residential house illuminated at golden hour',
    source: 'ai-generated',
  },
  lap: {
    url: lapImg,
    alt: 'Contemporary mixed-use residential and commercial property tower in India',
    source: 'ai-generated',
  },
  'business-loan': {
    url: businessLoanImg,
    alt: 'Indian entrepreneur collaborating with her team in a growing modern enterprise office',
    source: 'ai-generated',
  },
  'commercial-purchase': {
    url: commercialFinanceImg,
    alt: 'Modern Class-A commercial office building complex in an Indian business district',
    source: 'ai-generated',
  },
  'industrial-purchase': {
    url: industrialFinanceImg,
    alt: 'Modern Indian manufacturing facility with automated CNC machinery and engineers',
    source: 'ai-generated',
  },
};

export function getBundledProductImage(productId: string): ProductVisualAsset | null {
  return AI_PRODUCT_IMAGES[productId] || null;
}
