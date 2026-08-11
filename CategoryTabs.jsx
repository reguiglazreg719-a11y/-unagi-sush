import { X, Check } from "lucide-react";

export default function ProductModal({
  product,
  selectedVariant,
  onSelectVariant,
  onClose,
  onConfirm,
}) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-bg-sidebar rounded-2xl w-full max-w-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 relative animate-[fadeIn_0.2s_ease]"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <X size={16} />
        </button>

        {/* يسار: صورة الطبق */}
        <div className="aspect-square sm:aspect-auto sm:h-full">
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* يمين: الفارياسيون + السعر */}
        <div className="p-6 flex flex-col">
          <h3 className="text-xl font-bold mb-1">{product.name}</h3>
          <p className="text-[12px] text-white/45 leading-snug mb-5">
            {product.desc}
          </p>

          <span className="text-[11px] font-semibold text-white/50 tracking-wide mb-2">
            CHOISISSEZ UNE OPTION
          </span>

          <div className="flex flex-col gap-2 mb-6">
            {product.variants.map((variant) => {
              const isSelected = selectedVariant?.id === variant.id;
              return (
                <button
                  key={variant.id}
                  onClick={() => onSelectVariant(variant)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 border transition-colors ${
                    isSelected
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "border-orange-500 bg-orange-500"
                          : "border-white/30"
                      }`}
                    >
                      {isSelected && (
                        <Check size={11} className="text-white" strokeWidth={3} />
                      )}
                    </span>
                    <span className="text-[14px] font-medium">
                      {variant.label}
                    </span>
                  </div>
                  <span className="text-[14px] font-bold">
                    {variant.price.toLocaleString()} DZD
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={onConfirm}
            className="mt-auto w-full rounded-full bg-orange-500 hover:bg-orange-400 transition-colors text-white font-bold py-3.5 flex items-center justify-center gap-2"
          >
            Ajouter · {selectedVariant?.price.toLocaleString()} DZD
          </button>
        </div>
      </div>
    </div>
  );
}
