export default function ProductCard({ product, onOpen }) {
  const minPrice = Math.min(...product.variants.map((v) => v.price));
  const maxPrice = Math.max(...product.variants.map((v) => v.price));

  return (
    <div
      onClick={() => onOpen(product)}
      className="bg-bg-card rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-transform hover:-translate-y-1"
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-[15px] mb-1">{product.name}</h3>
        <p className="font-bold text-[13px] mb-2">
          {minPrice.toLocaleString()} DZD – {maxPrice.toLocaleString()} DZD
        </p>
        <p className="text-[12px] text-white/45 leading-snug flex-1">
          {product.desc}
        </p>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            IN STOCK
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(product);
            }}
            className="w-8 h-8 rounded-full bg-[#3a3a3a] flex items-center justify-center text-lg leading-none hover:bg-orange-500 transition-all"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
