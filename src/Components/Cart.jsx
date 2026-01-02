import React, { useContext } from "react";
import { FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";  
import { dataContext } from "../context/UserContext";
import Checkout from "./Checkout";

function Cart() {
     const {showCart, setshowCart} = useContext(dataContext);
     ho
  return (
    <div className="h-full flex flex-col">

<div className="px-6 py-4 border-b flex items-center justify-between">
  <h2 className="text-xl font-semibold text-gray-900">Your Cart</h2>
  
  <button 
    className="text-gray-500 hover:text-gray-700 transition text-2xl cursor-pointer"
    onClick={() => setshowCart(false)}
  >
    <IoClose />
  </button>
</div>

<div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
  {[1, 2, 3].map((i) => (
    <div 
      key={i}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white shadow-sm hover:shadow-md rounded-xl p-4 transition"
    >
      <div className="flex items-start sm:items-center gap-4 w-full sm:w-auto">
        <div className="w-16 h-16 bg-gray-200 rounded-lg shrink-0"></div>

        <div className="flex flex-col mt-2 sm:mt-0">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
            Item Name
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Category • Type
          </p>
          <p className="text-gray-700 font-medium mt-1">Rs 350</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-3 sm:mt-0">
        <span className="text-gray-800 font-medium">1x</span>
        <button className="text-red-500 hover:text-red-600 transition cursor-pointer">
          <FaTrash />
        </button>
      </div>
    </div>
  ))}
</div>

<div className="border-t px-4 sm:px-6 py-4 bg-gray-50 sticky bottom-0">
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2 sm:gap-0">
    <span className="text-lg font-semibold text-gray-800">Total:</span>
    <span className="text-lg font-bold text-emerald-600">Rs 1050</span>
  </div>

  <button className="w-full sm:w-auto sm:px-10 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow hover:shadow-lg">
    Proceed to Checkout
  </button>
</div>


    </div>
  );
}

export default Cart;
