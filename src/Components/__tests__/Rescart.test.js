import { render,screen } from "@testing-library/react"
import Rescart from "../Rescart"
import Mock_Data from "../Mocks/resMockData.json";
import "@testing-library/jest-dom";

it("Should render resCart Component",()=>{
    render(<Rescart resData={Mock_Data}/>)
    const name = screen.getByText("Blue Tokai Coffee Roasters");
    expect(name).toBeInTheDocument();
})