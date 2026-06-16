import { render, screen } from "@testing-library/react";
import Contact from "../Contact";
import "@testing-library/jest-dom";

describe("Should COntact Us Page is rendering", () => {
    // beforeAll(()=>{
    //     console.log("before all");
    // })
    // beforeEach(()=>{
    //     console.log("before Each");
    // })
    // afterAll(()=>{
    //     console.log("After All");
    // })
    // afterEach(()=>{
    //     console.log("After Each");
    // })
  test("Should contact us page load", async () => {
    render(<Contact />);
    const heading = await screen.findByRole("heading");
    //Assertion
    expect(heading).toBeInTheDocument();
  });
  test("Should Submit button is inside Contact Us Page", async () => {
    render(<Contact />);
    const button = await screen.getByText("Submit");
    expect(button).toBeInTheDocument();
  });
  it("Should have 3 input boxes in contact us page", () => {
    render(<Contact />);
    const inputBoxes = screen.getAllByRole("textbox");
    // console.log(inputBoxes)
    expect(inputBoxes.length).toBe(3);
  });
  it("Should have have placeholder Name inside it", () => {
    render(<Contact />);
    const name = screen.getByPlaceholderText("Name");
    expect(name).toBeInTheDocument();
  });
});
