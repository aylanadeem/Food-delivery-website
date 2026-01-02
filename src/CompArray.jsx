import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { FaUtensils } from "react-icons/fa6";
import { FaPizzaSlice } from "react-icons/fa";
import { FaHamburger } from "react-icons/fa";





export const categories = [
    {
        id: 1,
        "name": "All",
        "icon": <TiThSmall/>
    },
       {
        id: 2,
        "name": "Breakfast",
        "icon": <MdOutlineFreeBreakfast />

    },
       {
        id: 3,
        "name": "Soup",
        "icon": <LuSoup />
    },
       {
        id: 4,
        "name": "Pasta",
        "icon": <CiBowlNoodles />
    },
       {
        id: 5,
        "name": "Main course",
        "icon": <FaUtensils />
    },
       {
        id: 6,
        "name": "Pizza",
        "icon": <FaPizzaSlice />

    },
       {
        id: 7,
        "name": "Burger",
        "icon": <FaHamburger />

    }
    
]