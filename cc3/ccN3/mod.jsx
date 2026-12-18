import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { modifie } from "./slice";
import { services } from "./data";

export function ModifieReclamation(){
    const listR=useSelector(s=>s.listReclamations);
    const id=useSelector(s=>s.idM);
    const [Rcl,setRcl]=useState(listR.find(x=>x.code==id));
    const dis=useDispatch();
    return <div>{id!=0 && 
    <form onSubmit={(e)=>{e.preventDefault();
            dis(modifie(Rcl))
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
            <label>Statut</label><br/><br/>
            <input type="text" onChange={(e)=>setRcl({...Rcl,statut:e.target.value})} /><br/><br/>
            <input type="submit" value="Modifie"/>
        </form>}</div>
}