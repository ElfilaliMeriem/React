import { useState } from "react";
import { ListVoitures } from "./ListeVoitures";
import {voitures} from "./data"
export function App(){
    const [listV,setV]=useState(voitures);
    return <div>
        <h1></h1>
        <ListVoitures Voitures={listV} setVoitures={setV}/>
        </div>
}