import { fireEvent, render, screen } from "@testing-library/react";
import RestroMenu from "../RestroMenu";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import Header from "../Header";
import { BrowserRouter } from "react-router-dom";
import"@testing-library/jest-dom";
import Cart from "../Cart";

it("Should render the cart and menu component and workflow of add to card button", () => {
  render(
    <BrowserRouter>
      {" "}
      <Provider store={appStore}>
        <Header />
        <RestroMenu />
        <Cart/>
      </Provider>
    </BrowserRouter>,
  );
  const accordian = screen.getByText("Ultimate Cheese Crust Pizza");
  fireEvent.click(accordian);
  const itemList = screen.getAllByTestId("itemList");
  expect(itemList.length).toBe(8);
  //For button
  const AllButton = screen.getAllByText("Add+");
  fireEvent.click(AllButton[0]);
  const cart = screen.getByText("🛒 1");
  expect(cart).toBeInTheDocument();
  fireEvent.click(AllButton[1]);
  const cart1 = screen.getByText("🛒 2");
  expect(cart1).toBeInTheDocument();
  
  //Cart component
  fireEvent.click(cart1);
 const updatedaddeditems = screen.getAllByTestId("itemList");
 expect(updatedaddeditems.length).toBe(10);

 //clear button
 const clearbtn = screen.getByRole("button",{name : "Clear Cart"});
 fireEvent.click(clearbtn);
 const clearedcart = screen.getByText("there is empty cart!! Hunger and Anger is uncontrollable");
 expect(clearedcart).toBeInTheDocument();
  
});
