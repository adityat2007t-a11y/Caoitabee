import React, { useState } from 'react';
import { X, Image as ImageIcon, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { ALL_CATALOG_PRODUCTS } from '../config';
import {
  ProductImageOverrideMap,
  updateProductImageOverride,
} from '../services/productImageService';

interface AdminProductImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  overrides: ProductImageOverrideMap;
  onUpdated: () => void;
}

export const AdminProductImageModal: React.FC<AdminProductImageModalProps> = ({
  isOpen,
  onClose,
  overrides,
  onUpdated,
}) => {
  const [selectedId, setSelectedId] = useState(ALL_CATALOG_PRODUCTS[0].id);
  const [imageUrl, setImageUrl] = useState('');
  const [altText, setAltText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  if (!isOpen) return null;

  const selectedProduct = ALL_CATALOG_PRODUCTS.find((p) => p.id === selectedId);
  const currentOverride = overrides[selectedId];

  const handleSelectProduct = (id: string) => {
    setSelectedId(id);
    setImageUrl(overrides[id]?.imageUrl || '');
    setAltText(overrides[id]?.altText || '');
    setStatus(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const trimmed = imageUrl.trim();
    if (trimmed && !/^(https?:\/\/|\/)/i.test(trimmed)) {
      setStatus({
        ok: false,
        text: 'Enter a valid https://, http://, or relative / image URL.',
      });
      return;
    }

    setIsSaving(true);
    const res = await updateProductImageOverride(selectedId, trimmed, altText);
    setIsSaving(false);

    if (res.success) {
      setStatus({
        ok: true,
        text: trimmed
          ? 'Product image URL updated.'
          : 'Override cleared. Default asset restored.',
      });
      onUpdated();
    } else {
      setStatus({ ok: false, text: res.error || 'Failed to update product image.' });
    }
  };

  const handleClearOverride = async () => {
    setImageUrl('');
    setIsSaving(true);
    const res = await updateProductImageOverride(selectedId, '', '');
    setIsSaving(false);
    if (res.success) {
      setAltText('');
      setStatus({ ok: true, text: 'Override removed. Default asset restored.' });
      onUpdated();
    } else {
      setStatus({ ok: false, text: res.error || 'Could not clear override.' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F263D]/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Manage Product Images"
    >
      <div className="bg-[#FFFDF8] rounded-2xl border border-[#E8E2D5] shadow-xl max-w-xl w-full p-6 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#F0ECE2] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FBF7EE] border border-[#E8E2D5] flex items-center justify-center text-[#173B5E]">
              <ImageIcon className="w-5 h-5 text-[#D5A33A]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#173B5E]">Manage Product Images</h3>
              <p className="text-xs text-[#56697A]">
                Authorised administrator image URL overrides for individual loan products.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#56697A] hover:text-[#173B5E] hover:bg-[#FBF7EE] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-product-select" className="block text-xs font-semibold text-[#173B5E]">
              Select Product
            </label>
            <select
              id="admin-product-select"
              value={selectedId}
              onChange={(e) => handleSelectProduct(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E8E2D5] bg-[#FFFDF8] text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#D5A33A]"
            >
              {ALL_CATALOG_PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.isFacility ? 'Working Capital Facility' : p.category})
                </option>
              ))}
            </select>
            {selectedProduct?.imagePromptDirection && (
              <p className="text-[11px] text-[#7E90A0]">
                Recommended direction: {selectedProduct.imagePromptDirection}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-image-url" className="block text-xs font-semibold text-[#173B5E]">
              Image URL (16:9 recommended)
            </label>
            <input
              id="admin-image-url"
              type="text"
              placeholder="https://... or /images/products/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E8E2D5] bg-[#FFFDF8] text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#D5A33A]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-image-alt" className="block text-xs font-semibold text-[#173B5E]">
              Accessible Alt Text (optional)
            </label>
            <input
              id="admin-image-alt"
              type="text"
              placeholder="Describe the product image"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E8E2D5] bg-[#FFFDF8] text-[#173B5E] focus:outline-none focus:ring-2 focus:ring-[#D5A33A]"
            />
          </div>

          {status && (
            <div
              className={`flex items-start gap-2 p-3 rounded-lg text-xs border ${
                status.ok
                  ? 'bg-[#E8F8F5] border-[#2BAE9B]/40 text-[#173B5E]'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              {status.ok ? (
                <CheckCircle2 className="w-4 h-4 text-[#2BAE9B] shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F0ECE2]">
            {currentOverride ? (
              <button
                type="button"
                onClick={handleClearOverride}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#56697A] hover:text-[#173B5E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Default</span>
              </button>
            ) : (
              <span className="text-[11px] text-[#7E90A0]">Using default asset</span>
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-[#173B5E] bg-[#FBF7EE] border border-[#E8E2D5] hover:border-[#D5A33A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-[#FFFDF8] bg-[#173B5E] hover:bg-[#0F263D] disabled:opacity-60 cursor-pointer"
              >
                {isSaving ? 'Saving...' : 'Save Image'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
