import { FormNew } from "./form";
import { InfoReclamation } from "./info";
import { ListeReclamation } from "./liste";
import { ModifieReclamation } from "./mod";

export function App(){
    return <div>
        <FormNew/>
        <ListeReclamation/>
        <InfoReclamation/>
        <ModifieReclamation/>
    </div>
}