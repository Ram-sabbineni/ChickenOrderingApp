import './CategoryFilter.css'

export default function CategoryFilter({ categories, selectedId, onSelect }) {
  return (
    <div className="category-filter">
      <button
        type="button"
        className={`category-chip ${selectedId === null ? 'active' : ''}`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={`category-chip ${selectedId === cat.id ? 'active' : ''}`}
          onClick={() => onSelect(cat.id)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
