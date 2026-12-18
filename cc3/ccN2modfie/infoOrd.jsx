import { useSelector } from "react-redux"

export const InfoOrdinateurs=()=>{
    const mar=useSelector(s=>s.Marque)
    const sal=useSelector(s=>s.Salle)
    const choix=useSelector(s=>s.choix)
    const list=useSelector(s=>s.listOrdinateurs)
    const listFilter=list.filter(x=>x.Marque==mar && x.Salle==sal && choix.includes(x.Intitulé))
    return <div>
        {
            choix.length>0 && <div>
            <h2>Ordinateur selectione:</h2>
            {listFilter.map((x,i)=><div key={i}>
            <p>Numero: {x.Numero}</p>
            <p>Intitule : {x.Intitulé}</p>
            <p>Date Achat : {x.DateAchat}</p>
            </div>)}
            </div>
        }
    </div>
}