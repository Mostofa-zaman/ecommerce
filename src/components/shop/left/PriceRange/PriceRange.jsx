import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

const PriceRange = ({ priceRange, setPriceRange }) => (
  <fieldset className="mb-6">
    <legend className="mb-3 text-sm font-semibold uppercase text-gray_900">Price range</legend>
    <RangeSlider min={0} max={2000} step={10} value={priceRange} onInput={setPriceRange} />
    <div className="mt-2 flex justify-between text-sm text-gray_600">
      <span>${priceRange[0]}</span>
      <span>${priceRange[1]}</span>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      {[
        ["All", [0, 2000]],
        ["Under $50", [0, 50]],
        ["$50–$200", [50, 200]],
        ["$200–$500", [200, 500]],
      ].map(([label, range]) => (
        <button key={label} type="button" onClick={() => setPriceRange(range)} className="rounded border border-gray_200 px-2 py-1 text-xs text-gray_700 hover:border-primary_500">
          {label}
        </button>
      ))}
    </div>
  </fieldset>
);

export default PriceRange;
