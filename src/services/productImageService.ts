/**
 * Service for fetching and managing admin-overridable product image URLs.
 * Public visitors fetch GET /api/products/images (read-only).
 * Updates via PUT /api/products/images/:productId require an authenticated admin Bearer token.
 */
import { supabase } from '../config/supabase';

export interface ProductImageOverrideMap {
  [productId: string]: {
    imageUrl: string;
    altText?: string;
    updatedAt?: string;
  };
}

let cachedOverrides: ProductImageOverrideMap | null = null;
let inflightPromise: Promise<ProductImageOverrideMap> | null = null;

export function clearProductImageCache() {
  cachedOverrides = null;
}

export async function fetchProductImageOverrides(force = false): Promise<ProductImageOverrideMap> {
  if (!force && cachedOverrides) {
    return cachedOverrides;
  }
  if (!force && inflightPromise) {
    return inflightPromise;
  }

  inflightPromise = fetch('/api/products/images')
    .then(async (res) => {
      if (!res.ok) return {};
      const data = await res.json().catch(() => null);
      if (data?.success && data.images && typeof data.images === 'object') {
        cachedOverrides = data.images as ProductImageOverrideMap;
        return cachedOverrides;
      }
      return {};
    })
    .catch(() => ({}))
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export async function getAdminAccessToken(): Promise<string | null> {
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    const token = data?.session?.access_token;
    const role = String(
      data?.session?.user?.app_metadata?.role ||
        data?.session?.user?.user_metadata?.role ||
        ''
    ).toLowerCase();
    if (token && (role === 'admin' || role === 'super_admin')) {
      return token;
    }
    return null;
  } catch {
    return null;
  }
}

export async function updateProductImageOverride(
  productId: string,
  imageUrl: string,
  altText?: string
): Promise<{ success: boolean; error?: string }> {
  const token = await getAdminAccessToken();
  if (!token) {
    return {
      success: false,
      error: 'Authorized administrator session required to update product images.',
    };
  }

  try {
    const res = await fetch(`/api/products/images/${encodeURIComponent(productId)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        imageUrl: imageUrl.trim(),
        altText: altText?.trim() || undefined,
      }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      return {
        success: false,
        error: data?.error || 'Could not update product image. Please verify the URL and permissions.',
      };
    }

    clearProductImageCache();
    return { success: true };
  } catch {
    return {
      success: false,
      error: 'Network error while saving product image override.',
    };
  }
}
