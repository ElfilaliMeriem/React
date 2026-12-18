import { useDispatch, useSelector } from "react-redux"
import {domaines,niveaux} from "./data"
import { rechercheFormation,info } from "./formslice";
import { useRef } from "react";

export function RechercheFormation(){
    const list=useSelector(s=>s.listFormation);
    const nive=useSelector(s=>s.niveaux);
    const dom=useSelector(s=>s.domaine);
    const dis=useDispatch();
    const niv=useRef(null);
    const domaine=useRef(null);
    return <div>
        Domaine: <select ref={domaine}>
            {domaines.map((x,i)=><option key={i}>{x}</option>)}
        </select>
        Niveau: <select ref={niv}>
            {niveaux.map((x,i)=><option key={i}>{x}</option>)}
        </select>
        <button onClick={()=>dis(rechercheFormation({domaine:domaine.current.value,niveaux:niv.current.value}))}>Rechercher</button>
        <h2>Formations trouvees: </h2>
        <select multiple onChange={(e)=>dis(info(e.target.value))}>
            {list.filter(x=>x.niveau==nive && x.domaine==dom).map((x,i)=><option key={i}>{x.intitule}</option>)}
        </select>
    </div>
}