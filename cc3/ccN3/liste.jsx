import {useSelector,useDispatch} from "react-redux";
import {useState} from "react";
import { delails, mod, suppremer } from "./slice";
export function ListeReclamation(){
    const listR=useSelector(s=>s.listReclamations);
    const dis=useDispatch();
    const [rech,setRech]=useState("")
    return <div>
        <input type="text" onChange={(e)=>setRech(e.target.value)} />
        <table border={1}>
            <tr>
                <th>Code</th>
                <th>Sujet</th>
                <th>Service</th>
                <th>Statut</th>
                <th>Action</th>
            </tr>
            {listR.filter(x=>x.service.toLowerCase().includes(rech.toLowerCase()) || x.statut.toLowerCase().includes(rech.toLowerCase())).map(x=>
                <tr key={x.code}>
                    <td>{x.code}</td>
                    <td>{x.sujet}</td>
                    <td>{x.service}</td>
                    <td>{x.statut}</td>
                    <td><button onClick={()=>dis(delails(x.code))}>Details</button><button onClick={()=>dis(suppremer(x.code))}>Supprimer</button><button onClick={()=>dis(mod(x.code))}>Modifie</button></td>
                </tr>
            )}
        </table>
    </div>
}