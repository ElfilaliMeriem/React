import { useSelector } from "react-redux";

export function InfoReclamation(){
    const listR=useSelector(s=>s.listReclamations);
    const id=useSelector(s=>s.id);
    const reclamation = listR.find(x=>x.code==id);
    return <div>
        {id!=0 &&
            <div>
                <p>Code: {reclamation.code}</p><hr/>
                <p>Sujet: {reclamation.sujet}</p><hr/>
                <p>Description: {reclamation.description}</p><hr/>
                <p>Service: {reclamation.service}</p><hr/>
                <p>statut: {reclamation.statut}</p>
            </div>
        }
    </div>
}