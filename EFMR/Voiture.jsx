export function Voiture({Voiture,Voitures,setV}){
    return <div>
        <h2>Liste des voitures</h2>
        <table>
            <tr>
                <th>#</th>
                <th>Marque</th>
                <th>TypeCarburant</th>
                <th>Prix de location</th>
                <th>image</th>
                <th>operations</th>
            </tr>
            <tr>{Voiture.id}</tr>
            <tr>{Voiture.Marque}</tr>
            <tr>{Voiture.TypeCarburant}</tr>
            <tr>{Voiture.PrixLocation}</tr>
            <tr><img src="Voiture.image"/></tr>
            <tr><button onClick={()=>setV(Voitures.filter(x=>x.id!=Voiture.id))}>Supprimer</button></tr>
        </table>
    </div>
}