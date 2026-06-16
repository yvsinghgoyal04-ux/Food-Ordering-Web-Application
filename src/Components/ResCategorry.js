import { useState } from "react";
import ItemList from "./ItemList";
const ResCategorry = ({data ,showOneItem ,setShowIndex}) =>{
    const onHandle = () =>{
        setShowIndex();
    }

    return (
        <div >
            <div className="w-6/12 m-auto p-4 my-4 bg-gray-100 shadow-lg ">
                <div className="flex justify-between cursor-pointer" onClick={onHandle} >
                    <span className="font-bold text-lg">{data.title}</span>
                <span>∨</span>
                </div>
                <div className="m-auto">
                     { showOneItem && <ItemList items={data?.itemCards}/> }
                </div>
            </div>
        </div>
    )
}
export default  ResCategorry;
//({data.itemcards.length})