import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { deleteAll } from "../Utils/cartSlice";

const Cart = () => {

  const dispatch = useDispatch();
  const clearItem = () => {
        dispatch(deleteAll());
  };
  const itemContent = useSelector((store) => store.cart.items);
  return (
    <div className="text-center m-4 p-4">
      <h1 className="text-2xl bold">Cart</h1>
      <button
        className="bg-black text-white rounded-3xl m-2 p-2"
        onClick={clearItem}
      >
        Clear Cart
      </button>
      {itemContent.length===0 &&  (<h1>there is empty cart!! Hunger and Anger is uncontrollable</h1>) }
      <div className="w-6/12 m-auto " data-testid="added items">
        <ItemList items={itemContent} />
      </div>
    </div>
  );
};
export default Cart;
