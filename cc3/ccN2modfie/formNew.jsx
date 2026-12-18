import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux"
import { addOrdinateur } from "./ordinateurSlice";

export const NewOrdinateur=()=>{
    const dis=useDispatch();
    const num = useRef(null);
    const intitule = useRef(null);
    const sal=useSelector(s=>s.Salle);
    const mar=useSelector(s=>s.Marque);
    const x=useSelector(s=>s.listOrdinateurs)
    return <form action={()=>dis(addOrdinateur({Numero:num.current.value,Marque:mar, Intitulé:intitule.current.value,DateAchat:new Date().toLocaleDateString("fr-MA"), Salle:sal}))}>
        <label>Numero: </label>
        <input type="number" ref={num}/><br/><br/>
        <label>Intitule: </label>
        <input type="text" ref={intitule}/><br/><br/>
        <input type="submit" value="Nouvel ordinateur"/> 
    </form>
}