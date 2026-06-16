import { fireEvent, render, screen } from "@testing-library/react";
import Header from "../Header";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import appStore from "../../utils/appStore";
import { BrowserRouter } from "react-router-dom";

it("Should render a login button on my header component", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );
  const LoginButton = screen.getByRole("button", { name: "Login" });
  expect(LoginButton).toBeInTheDocument();
});

it("Should render a Cart items on my header component", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );
  const LoginButton = screen.getByText("🛒 0");
  expect(LoginButton).toBeInTheDocument();
});
it("Should render a Cart irrespective of no. of items on my header component", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );
  const LoginButton = screen.getByText(/🛒/);
  expect(LoginButton).toBeInTheDocument();
});
it("Should render a Login button to change to Logout on Click", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>,
  );
  const LoginButton = screen.getByRole("button",{name:"Login"});
  fireEvent.click(LoginButton);
  const LogoutButton = screen.getByRole("button",{name: "Logout"});
  expect(LogoutButton).toBeInTheDocument();
});
