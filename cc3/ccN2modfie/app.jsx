import { DropList } from "./Droplist";
import { NewOrdinateur } from "./formNew";
import { InfoOrdinateurs } from "./infoOrd";
import { RecherchOrdinateurs } from "./rechOrdinateur";

export function App(){
    return <div>
        <DropList/>
        <button onClick={()=>dis(RechMarqSalle({marque:mar.current.value,salle:sal.current.value}))}>Recherche</button>
        <RecherchOrdinateurs/>
        <NewOrdinateur/>
        <InfoOrdinateurs/>
    </div>
}