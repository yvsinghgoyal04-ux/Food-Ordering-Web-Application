import mockMenuData from "../Utils/categoryMock";
import { useParams } from "react-router-dom";
const Category = () =>{
    const {type} = useParams();
    const item = mockMenuData[type];
    console.log(item);
    return (
        <div>
            <h3>{type.toUpperCase()}</h3>
            {
                item.map((it)=>{
                  return <i key={it.id}>{it.name}</i>
                })
            }
        </div>
    )
}
export default Category;