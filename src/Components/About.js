import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.Component{
    constructor(props){
        super(props);
        console.log("Parent constructor");
    }
    componentDidMount(){
        console.log("Parent component did mount");
    }
    render(){
        console.log("parent render")
        return (<div>
        <h1>About Page</h1>
        <h2>I am learning react here!!!</h2>
        <UserClass name = {"First"} location={"ujjain"} />
    </div>)
    }
}

export default About;