import { useState } from "react";
export function Ajouter({setl,l,r}){
    const [a,seta]=useState({});
    return <div>
        <h2>Nouvel utilisateur </h2> 
        <form onSubmit={(e)=>{e.preventDefault();setl([...l,{id:Math.max(...l.map(x=>x.id))+1,nom:a.nom,role:a.role,etat:"en cours",nbDeBlocages:0}])}}>
        <label>Nom complet</label><br/><br/>
        <input type="text" onChange={(e)=>{seta({...a,nom:e.target.value})}} /><br/><br/>
        <label>Role</label><br/><br/>
        {r.map((x,i)=><div key={i}><input type="radio" name="role" value={x} onChange={(e)=>seta({...a,role:e.target.value})}/>{x}<br/><br/></div>)}
        <input type="submit" value="Ajouter"/>
        </form> 
    </div>
}