export default function CategoryTabs({ categories, active, onChange }) {
  return (
    <nav className="flex flex-wrap gap-2 mb-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`rounded-full px-5 py-2 text-xs font-bold tracking-wide transition-colors ${
            active === cat
              ? "bg-white text-black"
              : "bg-transparent text-white/60 hover:text-white"
          }`}
        >
          {cat}
        </button>
      ))}
    </nav>
  );
}
