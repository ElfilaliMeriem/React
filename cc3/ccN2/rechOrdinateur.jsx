import { useDispatch, useSelector } from "react-redux"
import { rechIntitule } from "./ordinateurSlice";

export const RecherchOrdinateurs=()=>{
    const listOr=useSelector(s=>s.listOrdinateurs);
    const sal=useSelector(s=>s.Salle);
    const mar=useSelector(s=>s.Marque);
    const dis=useDispatch();
    const listOrdinateurs = (sal || mar)?listOr.filter(x=>x.Marque==mar && x.Salle==sal):listOr;
    return <div>
        <h2>Ordinateur trouves:</h2>
        <select multiple onChange={(e)=>dis(rechIntitule(e.target.value))}>
            {listOrdinateurs.map(x=><option key={x.Numero}>{x.Intitulé}</option>)}
        </select>
    </div>
}