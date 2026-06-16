import { CLOUDINARY_URL } from "../Utils/constants";
import { addItem } from "../Utils/cartSlice.js";
import { useDispatch } from "react-redux";
const ItemList = ({ items }) => {
  const dispatch = useDispatch();
  const handleItem = (c) => {
    dispatch(addItem(c));
  };
  return (
    <div>
      {items.map((c) => (
        <div
          data-testid="itemList"
          key={c.card.info.id}
          className=" border-gray-300 border-b-2 m-4 p-4 flex justify-between"
        >
          <div className="font-bold w-10/12">
            <span className="text-lg">{c.card.info.name}</span>
            <span>
              {"    "}₹{" "}
              {c.card.info.defaultPrice
                ? c.card.info.defaultPrice / 100
                : c.card.info.price / 100}
            </span>
            <p className="text-xs font-light mt-5">{c.card.info.description}</p>
          </div>
          <div className="w-2/12 ">
            <div className="absolute">
              <button
                className="bg-black text-white p-1 mx-9 mt-30 rounded-md"
                onClick={() => handleItem(c)}
              >
                Add+
              </button>
            </div>
            <img
              src={CLOUDINARY_URL + c.card.info.imageId}
              className=" rounded-2xl m-2"
            ></img>
          </div>
        </div>
      ))}
    </div>
  );
};
export default ItemList;
