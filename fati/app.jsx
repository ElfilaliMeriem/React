import {Drop} from './drop.jsx';
import {Rechercher} from './recherche.jsx';
import {marques,salles} from './data.jsx';
import { setmarque, setsalle, rechercher }from "./slice.js";
export default function App (){
    return <div>
        <Drop titre="Marques" list={marques}  setchamp={setmarque}/>
        <Drop titre="Salles" list={salles} setchamp={setsalle}/>
        <button onClick={()=>rechercher()}>Rechercher</button>
        <Rechercher />
    </div>
}