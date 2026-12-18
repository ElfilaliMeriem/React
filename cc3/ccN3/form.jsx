import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { services } from "./data";
import { ajouter } from "./slice";
export function FormNew(){
    const dis=useDispatch();
    const listR=useSelector(s=>s.listReclamations)
    const [Rcl,setRcl]=useState({});
    return <form onSubmit={(e)=>{e.preventDefault();
        dis(ajouter({...Rcl,code:Math.max(...listR.map(x=>x.code))+1,statut:"En attente"}))
    }}>
        <label>Sujet</label><br/><br/>
        <input type="text" onChange={(e)=>setRcl({...Rcl,sujet:e.target.value})} /><br/><br/>
        <label>Description</label><br/><br/>
        <input type="text" onChange={(e)=>setRcl({...Rcl,description:e.target.value})} /><br/><br/>
        <label>Services</label><br/><br/>
        <select onChange={(e)=>setRcl({...Rcl,service:e.target.value})}>
            {services.map((x,i)=>
                <option key={i}>{x}</option>
            )}
        </select><br/><br/>
        <input type="submit" value="Ajouter"/>
    </form>
}