import { useSelector,useDispatch } from "react-redux";
import {suppProduite,mdId} from "./prodSlice";
export function ListPr(){
    const n=useSelector(s=>s.rechNom);
    const list=useSelector(s=>s.listPr);
    const dsp=useDispatch();
    let listP=list.filter(x=>x.nom.includes(n));
    return <div>
        <h2>Liste des produits</h2>

        {listP.map((x)=>{ return<div>
                <h3>{x.nom}</h3>
                <p>{x.prix}</p>
                <button onClick={()=>dsp(mdId(Number(x.code)))}>🖊️</button>
                <button onClick={()=>dsp(suppProduite(x.code))}>🗑️</button>
            </div>
        })}
    </div>
}