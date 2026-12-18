
export function Recherche({setrechereche}){
    let x="";
    return <div><input type="texte" onChange={(e)=>x=e.target.value}/> 
    <button onClick={()=>{setrechereche(x)}}>Recherche</button><br/><br/></div>

}