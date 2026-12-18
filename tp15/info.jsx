import {service} from "./date"
export function InfoServece({setNum,l,numS}){
    let x=service.find(x=>x.numero==numS);
    return <div>
        Service <select onChange={(e)=>setNum(e.target.value)} >
            {service.map((x,i)=><option value={x.numero}>{x.titre}</option>)}
        </select>
        <p>Numero : {x.numero}</p>
        <p>Titre : {x.titre}</p>
        <p>Description : {x.Description}</p>
        <p>Nombre de personels: {l.length}</p>
    </div>
}