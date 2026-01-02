import React, { createContext, useState } from 'react'
import { item } from '../CardData';
export const dataContext = createContext();

const UserContext = ({children}) => {
    let [input , setInput] = useState("");
    const [foodItems, setFoodItems] = useState(item);
    let [showCart, setshowCart] = useState(false);

    
    let data = {
      input , 
      setInput,
      foodItems,
      setFoodItems,
      showCart,
      setshowCart
}
  return (
    <dataContext.Provider value={data}>
        {children}
    </dataContext.Provider>
  )
}

export default UserContext
