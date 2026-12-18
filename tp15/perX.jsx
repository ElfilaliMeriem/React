export function PersonnelX({l,titre,setNl,Nl}){
    return <div>
        <h3>{titre}</h3>
        {l.map((x,i)=><div><input type="checkbox" value={x.id} key={i}
        onChange={(e)=>{(e.target.checked)?setNl([...Nl,e.target.value]):setNl(Nl.filter(y=>y!=e.target.value))}}/>
        <label>{x.nom} {x.prenom}</label></div>)}
    </div>
}