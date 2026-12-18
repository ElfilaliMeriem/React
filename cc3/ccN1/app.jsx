import { Client } from "./listClient";
import { Commande } from "./listCommand";
import { useSelector } from "react-redux";
export function App(){
    const voir = useSelector(s=>s.cachee);
    return <div>
        <Client/>
        {voir && <Commande/>}
    </div>
}