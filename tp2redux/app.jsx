import {SearchPr} from "./search";
import {ListPr} from "./list";
import {Add} from "./add";
import {Modifie} from "./mod"
export function App(){
    return <div>
        <SearchPr/>
        <ListPr/>
        <Add/>
        <Modifie/>
    </div>
}