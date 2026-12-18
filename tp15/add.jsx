import { useState } from "react"

export function AddPersonnl(l,setl,chois){
    const [A,setA]=useState({})
    return <div>
        <form onSubmit={(e)=>{e.preventDefault();setl([...l,{id:Math.max(...l.map(x=>x.id)),nom:A.nom,prenom:A.prenom,serviceId:chois}])}}>
            <label>Nom: </label>
            <input type="text" onChange={(e)=>setA({...A,nom:e.target.value})}/><br/><br/>
            <label>Prenom: </label>
            <input type="text" onChange={(e)=>setA({...A,prenom:e.target.value})}/><br/><br/>
            <input type="submit" value="Ajouter"/>
        </form>
    </div>
}