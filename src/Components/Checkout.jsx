import React, { useState } from "react";
import { useSelector } from "react-redux";

const Checkout = ({ setshowCart }) => {
  const items = useSelector((state) => state.cart);
  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  return (
    <div className="flex flex-col justify-between h-full w-full p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
        {!orderPlaced && (
          <button
            className="text-gray-600 hover:text-gray-800 font-semibold"
            onClick={() => setshowCart(true)} 
          >
            Back
          </button>
        )}
      </div>

      {orderPlaced ? (
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <p className="text-2xl font-bold text-green-600">🍽️ Your order has been placed!</p>
          <p className="mt-2 text-gray-600">We’re preparing your delicious meal now.</p>
          <button
            className="mt-6 bg-emerald-600 text-white py-2 px-6 rounded-xl font-semibold hover:bg-emerald-700 transition"
            onClick={() => setshowCart(false)}
          >
            Back to Cart
          </button>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {items.length > 0 ? (
              items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800">{item.name}</span>
                    <span className="text-gray-500 text-sm">
                      {item.qty}x {item.price} Rs each
                    </span>
                  </div>
                  <span className="text-gray-700 font-semibold">
                    Rs {item.price * item.qty}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center mt-10">Your cart is empty 😐</p>
            )}

            {items.length > 0 && (
              <div className="mt-4 p-4 border rounded-xl bg-gray-50 space-y-2">
                <div className="flex justify-between text-gray-700 font-medium">
                  <span>Subtotal:</span>
                  <span>Rs {total}</span>
                </div>
                <div className="flex justify-between text-gray-700 font-medium">
                  <span>Delivery:</span>
                  <span>Rs 200</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total:</span>
                  <span>Rs {total + 200}</span>
                </div>
              </div>
            )}
          </div>

          {items.length > 0 && (
            <button
              className="w-full mt-4 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Checkout;
