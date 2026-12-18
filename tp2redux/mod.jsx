import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import {modifieProduit} from "./prodSlice";
import { categorie } from "./data";
export function Modifie(){
    const dsp=useDispatch();
    const id=useSelector(s=>s.id);
    const p=useSelector(s=>s.listPr);
    const [nom,setnom]=useState({});
    const [prix,setprix]=useState({});
    return <div>
        <h2>Modification du produit</h2>
        <form onSubmit={(e)=>{e.preventDefault();
            dsp(modifieProduit({nom,prix}))
        }}>
            <p>code:{id}</p>
            Nom <br/><br/><input type="text" placeholder="nom" onChange={(e)=>{setnom(e.target.value)}} /><br/><br/>
            Prix <br/><br/><input type="number" placeholder="prix" onChange={(e)=>setprix(e.target.value)} /><br/><br/>
            <select onClick={(e)=>setct(e.target.value)}><br/><br/>
                            {categorie.map((x,i)=><option key={i}>{x}</option>)}
            </select><br/><br/>
            <input type="submit" value="Modifie"/>
        </form>
    </div>
}