import { DropList } from "./Droplist";
import { NewOrdinateur } from "./formNew";
import { InfoOrdinateurs } from "./infoOrd";
import { RecherchOrdinateurs } from "./rechOrdinateur";

export function App(){
    return <div>
        <DropList/>
        <RecherchOrdinateurs/>
        <NewOrdinateur/>
        <InfoOrdinateurs/>
    </div>
}