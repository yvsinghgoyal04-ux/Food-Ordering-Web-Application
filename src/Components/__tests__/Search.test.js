import { fireEvent, render, screen } from "@testing-library/react";
import Body from "../Body";
import { act } from "react-dom/test-utils";
import Mock_Data from "../Mocks/mockResList.json";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { SearchSource } from "jest";

global.fetch = jest.fn(() => {
  return Promise.resolve({
    json: () => {
      return Promise.resolve(Mock_Data);
    },
  });
});
it("Should render Body Component with search btn", async () => {
  await act(async () => {
    render(
      <BrowserRouter>
        <Body />
      </BrowserRouter>,
    );
  });
  const cardBeforSearch = screen.getAllByTestId("rescard");
  expect(cardBeforSearch.length).toBe(8);
  const searchbtn = screen.getByRole("button", { name: "search" });

  const inputSearch = screen.getByTestId("inputSearch");
  fireEvent.change(inputSearch, { target: { value: "pizza" } });
  fireEvent.click(searchbtn);
  const rescards = screen.getAllByTestId("rescard");
  expect(rescards.length).toBe(1);
});
it("Should render my body component with Top rated restro button",async()=>{
    await act(async ()=>{
    render(<BrowserRouter><Body/></BrowserRouter>);
    });
    const toprebtn = await screen.findByRole("button",{name: "Top Rated Restro's"});
    fireEvent.click(toprebtn);
    const resCardsAfterClick = screen.getAllByTestId("rescard");
    expect(resCardsAfterClick.length).toBe(1);
})

