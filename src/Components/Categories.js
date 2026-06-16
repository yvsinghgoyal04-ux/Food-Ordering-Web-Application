import { Link } from "react-router-dom";
import mockMenuData from "../Utils/categoryMock";
const Categories = () => {
  console.log(mockMenuData);
  return (
    <div>
      <Link to="/category/sweet">Sweet</Link>
      <br />
      <Link to="/category/chinese">Chinese</Link>
      <br />
      <Link to="/category/northindian">North Indian</Link>
    </div>
  );
};
export default Categories;
