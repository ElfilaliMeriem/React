import { useState } from "react";
import {service,personels} from "./date"
import {InfoServece} from "./info"
import {AddPersonnl} from "./add"
import {PersonnelX} from "./perX"
export function App(){
    const [S,setS]=useState(service[0].numero);
    const [list,setlist]=useState(personels);
    const [lid,setlid]=useState([]);
    let ser=lid.map(x=>+x);
    let listS=list.filter(x=>x.serviceId==S);
    let listnonS=list.filter(x=>x.serviceId!=S);
    return <div>
        <InfoServece setNum={setS} l={listS} numS={S}/>
        <AddPersonnl l={list} setl={setlist} chois={S}/>
        <PersonnelX l={listS} titre={"List de personnels de service"+S} setNl={setlid} Nl={lid}/>
        <button onClick={()=>setlist(list.map(x=>(ser.includes(x.id))?{...x,serviceId:S}:x))} >{`<=`}</button>
        <PersonnelX l={listnonS} titre="Autre Personnels" setNl={setlid} Nl={lid}/>
        <button onClick={()=>setlist(list.filter(x=>!ser.includes(x.id)))}>Supprimer</button>
    </div>
}