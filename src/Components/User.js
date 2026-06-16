import { useState } from "react";
const User = (props)=>{
    const[count] = useState(0);
    const [count2] = useState(1);
    return(
        <div className="User-cart">
            <h3>Name: {props.name}</h3>
            <h4>Location: {props.location}</h4>
            <h5>Contact: Yvsingh07</h5>
            <h4>Count = {count}</h4>
            <h4>Count2 = {count2}</h4>
        </div>
    )
}
export default User;