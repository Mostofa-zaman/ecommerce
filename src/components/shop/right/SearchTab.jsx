import { FiSearch } from "react-icons/fi";

const SearchTab = ({ setSearch, sort, setSort, search }) => (
  <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <form
      role="search"
      className="flex w-full sm:max-w-md"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor="shop-search" className="sr-only">Search products</label>
      <input id="shop-search" name="search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for anything..." className="min-w-0 flex-1 border border-gray_200 bg-white px-3 py-3 focus:outline-primary_500" />
      <button type="submit" aria-label="Search products" className="border border-l-0 border-gray_200 bg-white px-4 text-gray_900 hover:text-primary_600"><FiSearch size={20} aria-hidden="true" /></button>
    </form>
    <label className="flex items-center gap-2 text-sm text-gray_700">
      <span className="whitespace-nowrap">Sort by:</span>
      <select value={sort} onChange={(event) => setSort(event.target.value)} className="min-w-40 border border-gray_200 bg-white px-3 py-3">
        <option value="popular">Popularity</option>
        <option value="latest">Latest</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
      </select>
    </label>
  </div>
);

export default SearchTab;
