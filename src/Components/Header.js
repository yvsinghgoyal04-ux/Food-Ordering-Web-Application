import { useContext, useEffect, useState } from "react";
import { LOGO_URL } from "../Utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../Utils/useOnlineStatus";
import UserContext from "../Utils/UserContext";
import { useSelector } from "react-redux";
const Header = () => {  
     const[btnLog,setBtnLog] = useState("Login");

     useEffect(()=>{
       //console.log("use called");
     },[btnLog])
   //console.log("header render");
   const onlineStatus = useOnlineStatus();
   const {LoggedInUser} = useContext(UserContext);
  const cartItems = useSelector((store) => store.cart?.items || []);

  return(

    
  <div className="header flex justify-between bg-orange-300 shadow-lg">
    <img
      className="logo w-25 m-3 "
      src= {LOGO_URL}
    />
    <ul className="lists flex justify-around items-center">
      <li className="mx-4 px-2"><Link to = "/" >Home</Link></li>
      <li className="mx-4 px-2"><Link to = "/about" >About us</Link></li>
      <li className="mx-4 px-2"><Link to = "/contact" >Contact Us</Link></li>
      <li className="mx-4 px-2"><Link to = "/grocery"> Grocery</Link>
      </li>
      <li className="mx-4 px-2 "><Link to="/cart">🛒 {cartItems.length}</Link></li>
      <button className="Login mx-4" onClick={()=>{
       return btnLog==="Login" ? setBtnLog("Logout") : setBtnLog("Login");
      }}>{btnLog}</button>
      <li className="text-lg font-bold mx-4 px-2">{LoggedInUser}</li>
      <li className="mx-4 px-2">Online Status : {onlineStatus ? "🟢":"🔴"}</li>
    </ul>
  </div>
)};

export default Header;