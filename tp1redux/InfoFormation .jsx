import { useSelector } from "react-redux";

export function InfoFormation(){
    const listForm=useSelector(s=>s.listFormation)
    const choix=useSelector(s=>s.choix)
    const listChoixFormation = listForm.filter(x=>choix.includes(x.intitule))
    return <div>
        {choix.length>0 &&
        <div>
            <h3>Formations Selectionnee : </h3>
            {listChoixFormation.map(x=>
            <div key={x.code}>
            <p>Code : {x.code}</p>
            <p>Intitule : {x.intitule}</p>
            <p>Duree : {x.duree}</p>
            <p>Domaine : {x.domaine}</p>
            </div>)}
        </div>
        }
    </div>
}