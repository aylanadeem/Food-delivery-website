import React from "react";
import { FaStar } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { AddItem } from "../redux/cartSlice"; 
import { toast } from "react-toastify";


function Card({ item }) {
    const dispatch = useDispatch();

  return (
<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transform 
hover:-translate-y-1 transition-all duration-300 overflow-hidden w-full">

  <img
    src={item.image}
    alt={item.name}
    loading="lazy"
    className="h-40 sm:h-44 md:h-48 w-full object-cover"
  />

  <div className="p-4 flex flex-col">
    <h3 className="text-gray-900 font-semibold text-lg truncate">
      {item.name}
    </h3>

    <p className="text-sm text-gray-500 mt-1 capitalize truncate">
      {item.category} • {item.type}
    </p>

    <div className="flex items-center justify-between mt-3">
      <span className="text-emerald-600 font-bold text-lg">
        Rs {item.price}
      </span>

      <div className="flex items-center gap-1 text-yellow-500 text-sm">
        <FaStar />
        <span className="text-gray-700">{item.rating}</span>
      </div>
    </div>

    <button
      className="mt-4 w-full bg-emerald-600 text-white py-2 rounded-xl hover:bg-emerald-700 hover:scale-105 transition-transform duration-200"
      onClick={() => {
        dispatch(AddItem(item));
        toast.success("Item added to cart");
      }}
    >
      Add to Cart
    </button>
  </div>
</div>

  );
}

export default Card;
