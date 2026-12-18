import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import {AjouterProduit} from "./prodSlice";
import {categorie} from "./data"
export function Add(){
    const dsp=useDispatch();
    const lp=useSelector(s=>s.listPr);
    const [p,setp]=useState({});
    
    return <div>
        <h2>Ajouter</h2>
        <form action={()=>
            dsp(AjouterProduit(p))
        }>
            <input type="text" placeholder="nom" onChange={(e)=>{setp({...p,code:Math.max(...lp.map(x=>x.code))+1,nom:e.target.value})}} /><br/><br/>
            <input type="number" placeholder="prix" onChange={(e)=>setp({...p,prix:e.target.value})} /><br/><br/>
            <select onClick={(e)=>setp({...p,categorie:e.target.value})}><br/><br/>
                {categorie.map((x,i)=><option key={i}>{x}</option>)}
            </select><br/><br/>
            <input type="submit" value="Ajouter"/>
        </form>
    </div>
}