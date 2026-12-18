import { useSelector } from "react-redux";
export const Commande=()=>{
    const listCl=useSelector(s=>s.listClient);
    const num = useSelector(s=>s.id);
    let listCommande = listCl.find(x=>x.Numero===num).Commandes
    return <div>
        <h2>La liste de ses commandes:</h2>
        <table border={1}>
            <tr>
                <th>Code</th>
                <th>DateCommande</th>
                <th>Montant</th>
            </tr>
            {listCommande.map(x=>
                <tr>
                    <td>{x.Code}</td>
                    <td>{x.DateCommande}</td>
                    <td>{x.Montant}</td>
                </tr>
            )}
        </table>
        <p>Montant total de ses commandes : {listCommande.reduce((x,s)=>x+s.Montant,0)}</p>
    </div>
}