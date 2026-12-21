const SearchTab = ({ setSearch, sort, setSort, search }) => (
  <div className="mb-4 flex flex-col gap-3 rounded-lg bg-gray_50 p-3 sm:flex-row sm:items-center sm:justify-between">
    <form
      role="search"
      className="flex w-full sm:max-w-md"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor="shop-search" className="sr-only">Search products</label>
      <input id="shop-search" name="search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="min-w-0 flex-1 rounded-l border border-gray_200 bg-white px-3 py-2 focus:outline-primary_500" />
      <button type="submit" className="rounded-r bg-secondary_700 px-4 py-2 text-sm font-semibold text-white hover:bg-secondary_800">Search</button>
    </form>
    <label className="flex items-center gap-2 text-sm text-gray_700">
      Sort by
      <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded border border-gray_200 bg-white px-3 py-2">
        <option value="popular">Popularity</option>
        <option value="latest">Latest</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
      </select>
    </label>
  </div>
);

export default SearchTab;
