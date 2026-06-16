import menu from "../Utils/menu.json";
import { useState,useEffect } from "react";
const useRestroMenu = () =>{
    const [resInfo,setResInfo] = useState(null);
    useEffect(()=>{
        setResInfo(menu);
    })
    return resInfo;
}
export default useRestroMenu;