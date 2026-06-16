/* how can we create a nestesd structure insinde our dom
 <div id = "parent">
    <div id = "child">
           <h1> i am heding</h1>
           <h2> i am heding 2 </h2>
    </div> 
 </div>
 */
import React from "react";
import ReactDOM from "react-dom/client";

let parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    [
      React.createElement("h1", { key: "h1" }, "i am heading"),
      React.createElement("h2", { key: "h2" }, "Yashvardha")
    ]
  )
);

let root = ReactDOM.createRoot(document.querySelector("#j"));
root.render(parent);
