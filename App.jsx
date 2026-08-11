import { ShoppingBag, Lock } from "lucide-react";

export default function Header({ itemCount }) {
  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-lg font-bold shrink-0">
          🍣
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-wide text-white/50 leading-none mb-0.5">
            Premium Sushi Bar
          </div>
          <h1 className="text-xl font-bold leading-none">Unagi Sushi</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold tracking-wide hover:bg-white/5 transition-colors">
          <Lock size={13} />
          STAFF
        </button>
        <button className="relative w-10 h-10 rounded-full bg-bg-soft flex items-center justify-center hover:bg-[#333] transition-colors">
          <ShoppingBag size={17} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-500 text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
