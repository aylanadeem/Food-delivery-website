import React, { useContext, useState } from "react";
import Navbar from "../Components/Navbar";
import Categories from "../Components/Categories";
import { categories } from "../CompArray";
import Card from "../Components/Card";
import { item } from "../CardData"; 
import { dataContext } from "../context/UserContext";
import { FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { AddItem, RemoveItem, DecrementItem } from "../redux/cartSlice";
import Checkout from "../Components/Checkout";

function Home() {
  const { foodItems, setFoodItems, input, setInput, showCart, setshowCart } = useContext(dataContext);
  const [showCheckout, setshowCheckout] = useState(false); 

  const items = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce((total, item) => total + item.price * item.qty, 0);

  function filter(category) {
    if (category === "All") setFoodItems(item);
    else setFoodItems(item.filter((i) => i.category === category));
  }

  return (
    <>
      <div className="w-full min-h-screen bg-slate-400 flex flex-col items-center">
        <Navbar />

        {input.length === 0 && <Categories categories={categories} filter={filter} />}

        {input.length > 0 && foodItems.length === 0 && (
          <div className="w-full flex flex-col items-center mt-10">
            <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-md border border-gray-200">
              <span className="text-red-500 text-2xl">❌</span>
              <p className="text-gray-800 font-medium text-base">No results found</p>
            </div>
            <button
              onClick={() => setInput("")}
              className="mt-4 text-emerald-700 font-semibold hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        <div className="max-w-6xl px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {foodItems.map((singleItem) => (
            <Card key={singleItem.id} item={singleItem} />
          ))}
        </div>
      </div>

      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-2xl transition-transform duration-500 flex flex-col 
        w-full sm:w-[40vw] ${showCart ? "translate-x-0" : "translate-x-full"}`}
      >
        {!showCheckout ? (
          <>
            <div className="px-6 py-4 border-b flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Your Cart</h2>
              <button
                className="text-gray-500 hover:text-gray-700 transition text-2xl cursor-pointer"
                onClick={() => setshowCart(false)}
              >
                <IoClose />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-square">
              {items.length > 0 ? (
                items.map((cartItem, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row items-center sm:justify-between bg-gray-50 rounded-xl p-3 gap-3"
                  >
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <img
                        src={cartItem.image}
                        alt={cartItem.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover"
                      />
                      <div className="flex flex-col">
                        <h3 className="font-semibold text-gray-800">{cartItem.name}</h3>
                        <p className="text-xs text-gray-500">{cartItem.category}</p>
                        <p className="text-gray-700 font-medium">Rs {cartItem.price}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2 sm:mt-0">
                      <button
                        onClick={() => {
                          if (cartItem.qty > 1) dispatch(DecrementItem(cartItem.id));
                        }}
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                      >
                        -
                      </button>
                      <span className="text-gray-800 font-medium">{cartItem.qty}x</span>
                      <button
                        onClick={() => dispatch(AddItem(cartItem))}
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
                      >
                        +
                      </button>
                      <button
                        onClick={() => dispatch(RemoveItem(cartItem.id))}
                        className="text-red-500 hover:text-red-600 transition cursor-pointer ml-2"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center mt-10">Cart is empty 😢</p>
              )}
            </div>

            <div className="border-t px-6 py-4 bg-white">
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-semibold text-gray-800">Total:</span>
                <span className="text-lg font-bold text-emerald-600">{total}</span>
              </div>
              {items.length > 0 && (
                <button
                  className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition"
                  onClick={() => setshowCheckout(true)} 
                >
                  Proceed to Checkout
                </button>
              )}
            </div>
          </>
        ) : (
          <Checkout setshowCart={setshowCheckout} /> 
        )}
      </div>
    </>
  );
}

export default Home;
