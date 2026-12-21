import React from "react";
import { Link } from "react-router";

export const BestSellingProductContent = ({ productlist, title }) => {
  if (!productlist || productlist.length === 0) {
    return (
      <div>
        <h1 className="body_md_600 text-gray_900 mb-5 uppercase">{title}</h1>
        <p className="text-gray_500">No products available</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-y-4">
        <h1 className="body_md_600 text-gray_900 mb-5 uppercase">{title}</h1>

        {/* product details */}
        {productlist.map((p, index) => (
          <Link
            data-aos="fade-up"
            data-aos-delay={index * 50}
            to={`/product/${p.id}`}
            key={p.id || index}
            className="grid grid-cols-[30%_70%] border border-gray_100 px-3 py-2 hover:border-primary_300"
          >
            <img
              loading="lazy"
              src={p.images?.[0]}
              className="w-[80px] h-[80px] object-contain object-center"
              alt={p.title || "product"}
            />

            <div>
              <h3 className="body_sm_400 text-gray_900 w-fit truncate">
                {p.title}
              </h3>
              <p className="font-semibold text-secondary_700">${(p.price * (1 - (p.discountPercentage || 0) / 100)).toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};