export function Lister({liste,setl}){
    return <table border="1">
            <thead>
            <tr>
                <th>id</th>
                <th>Nom Complet</th>
                <th>Role</th>
                <th>Etat</th>
                <th>Decision</th>
                <th>Modifier</th>
                <th>Supprimer</th>
            </tr>
            </thead>
            <tbody>
            {liste.map((x,i)=>
            <tr key={i}>
                <td>{x.id}</td>
                <td>{x.nom}</td>
                <td>{x.role}</td>
                <td>{x.etat}</td>
                <td>
                    <button onClick={()=>
                    setl(liste.map(y=>(y.id!=x.id)?y:{...y,etat:(y.etat=="en cours" || y.etat == "bloque")?"valide":"bloque",nbDeBlocages:(y.etat=="bloque") ?y.nbDeBlocages+1:y.nbDeBlocages}))
                    }
                    >
                    {(x.etat=="en cours")?"Valider":(x.etat=="valide")?"Bloquer":"Debloquer"} 
                    </button>
                    {x.etat=="bloque" && `Nombre de deblocage : ${x.nbDeBlocages}`}
                    </td>
                    <td><button >Modifier</button></td>
                    <td><button >Supprimer</button></td>
            </tr>)}
            </tbody>
        </table>
}