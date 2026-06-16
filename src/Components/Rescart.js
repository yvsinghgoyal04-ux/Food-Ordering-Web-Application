import { CLOUDINARY_URL } from "../Utils/constants";

const Rescart = ({ resData }) => {
  if (!resData?.info) return null;
  //console.log(resData);
  const { name, cuisines, avgRating, cloudinaryImageId, sla } = resData.info;

  return (
    <div
      data-testid="rescard"
      className="rescart m-4 p-4 w-55 bg-gray-100 rounded-lg hover:bg-gray-200 "
    >
      <img
        className="cartlogo rounded-md "
        src={CLOUDINARY_URL + cloudinaryImageId}
        alt={name}
      />
      <h3 className="font-bold p-2  text-lg">{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating} ⭐</h4>
      <h5>{sla.slaString}</h5>
    </div>
  );
};
//isNewlyOnboarded

export const withNewLabel = (Rescart) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-1 rounded-lg">
          New
        </label>
        <Rescart {...props} />
      </div>
    );
  };
};

export default Rescart;
