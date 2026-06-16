import Rescart ,{withNewLabel}from "../Components/Rescart";
import { useContext, useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../Utils/useOnlineStatus";
import UserContext from "../Utils/UserContext";

const Body = () => {
  const [resList, setresList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filterres, setFilterres] = useState([]);
  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6109026&lng=77.1149472&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const json = await data.json();
    //console.log(json);
    const restaurants =
      json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants || [];

    setresList(restaurants);
    setFilterres(restaurants);
  };
  useEffect(() => {
    fetchData();
  }, []);
  const RestrocardWithNew = withNewLabel(Rescart);
  //console.log(resList);
  const onlineStatus = useOnlineStatus();
  if(onlineStatus===false){
    return<h1>Looks like you are offline !!!<br></br> Check Your Internet Connnection</h1>
  }
  const {LoggedInUser , setUserName} = useContext(UserContext);

  return resList.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="Topres flex items-center justify-between m-4">
        <button
          className="px2 py-1 w-40 h-8 mx-5 bg-orange-200 rounded-md"
          onClick={() => {
            const filtered = resList.filter(
              (restro) => restro?.info?.avgRating > 4.5  ,
            );
              setFilterres(filtered);
          }}
        >
          Top Rated Restro's
        </button>
        <div className="flex mx-40">
          <input
            className="border-2 px2 py-1 wh-8 m-2 ml-40 rounded-lg "
            data-testid="inputSearch"
            type="text"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          ></input>
          <button className="px2 py-1 w-20 h-8 m-2  bg-orange-200 rounded-md"
            onClick={() => {
              let filtered = resList.filter((res) => {
                return res.info?.name
                  .toLowerCase()
                  .includes(searchText.toLowerCase());
              });
              setFilterres(filtered);
            }}
          >
            search
          </button>
        </div>
        <div className="px2 py-1 w-20 h-8 ml-30 text-center bg-orange-200 rounded-md">
          <Link to="/categories/">Categories</Link>
        </div>
        <div>
          <label>UserName : </label>
          <input className="border border-black px-2 py-1 " value={LoggedInUser} onChange={(e)=>setUserName(e.target.value)}></input>
        </div>
      </div>
      <div className="res-cont flex flex-wrap">
        {filterres.map((restro, index) => (
          <Link to={"/restraunt/" + restro.info.id} key={restro.info.id}>
            {restro?.info?.isNewlyOnboarded ? <RestrocardWithNew resData={restro}/> : <Rescart resData={restro}/>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
