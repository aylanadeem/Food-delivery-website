import React, { useContext, useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { dataContext } from "../context/UserContext";
import { item } from "../CardData";
import { useSelector } from "react-redux";

function Navbar() {
  const { input, setInput, foodItems ,setFoodItems , showCart, setshowCart} = useContext(dataContext);
  useEffect(() => {
  let newList   = item.filter((i)=>i.name.includes(input)|| i.name.toLowerCase().includes(input) )
  setFoodItems(newList)
  }, [input])



    let items = useSelector(state=>state.cart)
  
  return (
    <nav className="w-full h-16 bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-between px-4 md:px-6">
      
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-emerald-600 flex items-center justify-center">
          <MdFastfood className="text-white text-2xl" />
        </div>
        <h1 className="text-lg font-semibold text-gray-900">
          FoodHub
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-2xl w-full max-w-150">
        <IoSearch className="text-gray-500 text-lg" />
        <input
          type="text"
          placeholder="Search food..."
          className="bg-transparent outline-none text-sm w-full text-gray-700"
          maxLength={30}  
          onChange={(e)=>setInput(e.target.value)}
          onSubmit={(e)=>e.preventDefault()}
          value={input}
        />
      </div>

      <div className="relative cursor-pointer">
        <div className="h-10 w-10 rounded-2xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition" onClick={()=>{setshowCart(true)}}>
          <FaShoppingCart className="text-gray-800" />
        </div>

        <span className="absolute -top-1 -right-1 h-5 w-5 bg-emerald-600 text-white text-xs rounded-full flex items-center justify-center">
          {items.length}
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
