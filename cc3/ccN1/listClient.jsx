import { RechClient,voir } from "./clientSlice";
import { useSelector, useDispatch } from "react-redux";
export const Client=()=>{
    const listCl=useSelector(s=>s.listClient);
    const num=useSelector(s=>s.id);
    const des=useDispatch();
    return <div>
        <label>Choisir un Client</label>
        <select onChange={(e)=>{des(RechClient(Number(e.target.value)));des(voir(false))}}>
            {listCl.map(x=><option key={x.Numero}>{x.Numero}</option>)}
        </select>
        {listCl.filter(x=>!num || x.Numero==num).map(x=>
            <div key={x.Numero}>
                <p>Numero : {x.Numero}</p>
                <p>Nom Complet : {x.NomComplet}</p>
                <button onClick={()=>des(voir(true))}>Voir commandes</button>
                <p>Nombre de Commandes : {x.Commandes.length}</p>
            </div>
        )}
    </div>
}