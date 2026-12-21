const PopularBrand = ({ brands = [], selectedBrand = "", onSelect }) => (
  <fieldset className="mb-6">
    <legend className="mb-3 text-sm font-semibold uppercase text-gray_900">Popular brands</legend>
    <div className="grid max-h-52 grid-cols-2 gap-2 overflow-y-auto">
      <label className="flex items-center gap-2 text-sm text-gray_700">
        <input type="radio" name="brand" checked={!selectedBrand} onChange={() => onSelect("")} className="accent-primary_500" />
        All brands
      </label>
      {brands.map((brand) => (
        <label key={brand} className="flex items-center gap-2 text-sm text-gray_700">
          <input type="radio" name="brand" checked={selectedBrand === brand} onChange={() => onSelect(brand)} className="accent-primary_500" />
          {brand}
        </label>
      ))}
    </div>
  </fieldset>
);

export default PopularBrand;
