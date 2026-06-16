import React from "react";
import UserContext from "../Utils/UserContext";
class UserClass extends React.Component{
    constructor(props){
        
        super(props);
        this.state = {
            userInfo : {
                name : "Yvsingh",
                location: "Default"

            }
        }
       // console.log(this.props.name+"child constructor")
    }
    async componentDidMount(){
        const data = await fetch("https://api.github.com/users/akshaymarch7");
        const json = await data.json();
        console.log(json);
         console.log(this.props.name+" component did mount")
        this.setState({
            userInfo: json,
        })
    }
    render(){
        const {name, location,avatar_url} = this.state.userInfo;
        console.log(this.props.name+"Child render")
        return(
             <div className="User-cart">
                <img src={avatar_url}></img>
            <h3>Name: {name}</h3>
            <h4>Location: {location}</h4>
            <h5>Contact: Yvsingh07</h5>
             <UserContext.Consumer>
                {(data)=> <h4>{data.LoggedInUser}</h4>}
             </UserContext.Consumer>
        </div>
        );
    }
}
export default UserClass;