import React, { lazy, Suspense, useEffect, useState } from "react";
import Categories from "./Components/Categories";
import Category from "./Components/Category";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import About from "./Components/About";
import Error from "./Components/Error";
import Contact from "./Components/Contact";
import RestroMenu from "./Components/RestroMenu";
import { Outlet } from "react-router-dom";
import UserContext from "./Utils/UserContext";
import appStore from "./Utils/appStore";
import Cart from "./Components/Cart";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";

const App = () => {
  const [userName, setUserName] = useState();
  useEffect(() => {
    const data = {
      Name: "Yash",
    };
    setUserName(data.Name);
  }, []);
  return (
    <Provider store={appStore}>
    <UserContext.Provider value={{ LoggedInUser: userName ,setUserName }}>
      <div className="app">
        <Header />

        <Outlet />
      </div>
    </UserContext.Provider>
    </Provider>
  );
};
const Grocery = lazy(() => import("./Components/Grocery"));

const rout = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h1>Loding</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/restraunt/:resId",
        element: <RestroMenu />,
      },
      {
        path: "/categories/",
        element: <Categories />,
      },
      {
        path: "/category/:type",
        element: <Category />,
      },
      {
        path: "/cart",
        element: <Cart/>
      }
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.querySelector("#j"));
root.render(<RouterProvider router={rout} />);
