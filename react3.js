import React from "react";
import ReactDOM from "react-dom/client";

//create react element
// let heading = React.createElement("h1",{
//     id : "heading"
// },
// "Namaste Yashvardhan");

//React Element
const jsxheading = <h1 id = "heading" className="jd">Varakum Yashvardhan singh</h1>;

//React functional component   --- All 3 are same{JS topic}
const HeadingFunctionComponent = () => (
<div>
  {reactele}
<h1>Jai Shree Mahakal</h1>
</div>);

const reactele = <i>Hare Krishna</i>

//component composition
const HeadingFunctionComponent2 = () => (
  <div id="conatiner">
    <HeadingFunctionComponent3/>
<h1>Jai ShreeNath</h1>  
<HeadingFunctionComponent/>  
</div>                                 // this is for multiple react element or jsx
);
const HeadingFunctionComponent3 = () => {
  return <h1>Jai Shree Krishna</h1>                            //for  curle braces you have to write "return"
};

let root = ReactDOM.createRoot(document.querySelector("#j"));
root.render(<HeadingFunctionComponent2/>);

