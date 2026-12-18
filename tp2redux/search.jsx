import { useDispatch } from "react-redux";
import {rechProduit} from "./prodSlice";
export function SearchPr(){
    const dsp=useDispatch();
    return <div>
        <h2>Recherche</h2>
        <input type="text" onChange={(e)=>dsp(rechProduit(e.target.value))} placeholder="nom de produite"/>
    </div>
}