function CategoryFilter({
  filterCategory,
  setFilterCategory,
}) {
  return (
    <div className="filter-card">
      <h3>Filter by Category</h3>

      <select
        value={filterCategory}
        onChange={(e) =>
          setFilterCategory(e.target.value)
        }
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">
          Entertainment
        </option>
        <option value="Education">
          Education
        </option>
      </select>
    </div>
  );
}

export default CategoryFilter;