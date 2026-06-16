import { useEffect } from "react";
import menu from "../Utils/menu.json";
import { useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
//import { useEffect } from "react";
import useRestroMenu from "../Utils/useRestroMenu";
import ResCategorry from "./ResCategorry";
const RestroMenu = () => {
  // const [ menuInfo,setMenuInfo] = useState(null);
  // console.log(menu);
  // const fetchData = async() =>{
  //     const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6109026&lng=77.1149472&restaurantId=699301&catalog_qa=undefined&submitAction=ENTER");
  //     const json = await data.json();
  //     console.log(json);
  //     setMenuInfo(json);
  // }
  // useEffect(()=>{
  //     fetchData();

  //  },[]);
  const menuInfo = useRestroMenu();
  const resId = useParams();
  //console.log(resId);

  const info = menuInfo?.data?.cards[2]?.card?.card?.info;
  const {
    avgRating,
    name,
    cuisines,
    sla,
    totalRatingsString,
    costForTwoMessage,
  } = info || {};
  const { itemCards } =
    menuInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card
      ?.card || {};
  //  // console.log(
  //     menuInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards,
  //   );
  const categories =
    menuInfo?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );
  const [showIndex, setShowIndex] = useState(null);
  if (menuInfo === null) return <Shimmer />;
  return (
    <div>
      <div>
        <div className="ml-85 mt-8">
          <h1 className="font-bold text-3xl">{name}</h1>
        </div>
        <div className="w-200 border-gray-200 border-1  shadow-2xl shadow-gray-300 m-auto mt-5 rounded-lg p-4 mt-5">
          <h3 className="font-bold">{costForTwoMessage}</h3>

          <p className="font-bold">{avgRating}⭐</p>
          <p className="font-extralight">Total Ratings {totalRatingsString}</p>
          <p> {sla?.deliveryTime} min</p>
        </div>
      </div>
      <div className="m-auto">
        {categories.map((c, index) => (
          <ResCategorry
            key={c?.card?.card?.title}
            showOneItem={index === showIndex ? true : false}
            data={c?.card?.card}
            setShowIndex={() => setShowIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};
export default RestroMenu;
