function SearchBar({ search, setSearch }) {
  return (
    <div style={{ margin: "25px 0" }}>
      <input
        type="text"
        placeholder="🔍 Search by description or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;