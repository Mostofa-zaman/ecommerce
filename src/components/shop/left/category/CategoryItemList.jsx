const CategoryItemList = ({ cItem = [], Caregoryfn, selectedCategory = "" }) => (
  <fieldset className="mb-6">
    <legend className="pb-3 text-sm font-semibold uppercase text-gray_900">Category</legend>
    <div className="max-h-64 space-y-2 overflow-y-auto">
      <label className="flex cursor-pointer items-center gap-2 text-sm text-gray_700">
        <input type="radio" name="category" checked={!selectedCategory} onChange={() => Caregoryfn("")} className="accent-primary_500" />
        All categories
      </label>
      {cItem.map((item) => (
        <label key={item} className="flex cursor-pointer items-center gap-2 text-sm capitalize text-gray_700">
          <input type="radio" name="category" checked={selectedCategory === item} onChange={() => Caregoryfn(item)} className="accent-primary_500" />
          {item.replaceAll("-", " ")}
        </label>
      ))}
    </div>
  </fieldset>
);

export default CategoryItemList;
