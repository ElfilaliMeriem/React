import { useDispatch } from "react-redux"
import { marques,salles } from "./data";
import { RechMarqSalle } from "./ordinateurSlice";
import { useRef } from "react";
export const DropList=()=>{
    const dis=useDispatch();
    const mar=useRef(null);
    const sal=useRef(null);
    return <div>
        Marque: <select ref={mar}>
            {marques.map((x,i)=>
                <option key={i}>{x}</option>
            )}
        </select>
        Salle: <select ref={sal}>
            {salles.map((x,i)=>
                <option key={i}>{x}</option>
            )}
        </select>
        <button onClick={()=>dis(RechMarqSalle({marque:mar.current.value,salle:sal.current.value}))}>Recherche</button>
    </div>

}