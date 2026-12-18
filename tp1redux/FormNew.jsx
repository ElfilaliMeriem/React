import { useRef } from "react"
import { useDispatch,useSelector } from "react-redux";
import { addFormation } from "./formslice";
export function FormNew(){
    // const newForm=useRef({intitule:"",duree:""});
    const intitule=useRef(null);
    const duree=useRef(null);
    const dis=useDispatch();
    const listForm=useSelector(s=>s.listFormation)
    const dom=useSelector(s=>s.domaine)
    const niv=useSelector(s=>s.niveaux)
    let Formation={code:Math.max(...listForm.map(x=>x.code))+1, domaine:dom, niveau:niv}
    return <form action={()=>{Formation={...Formation,intitule:intitule.current.value,duree:duree.current.value};dis(addFormation(Formation));console.log(listForm)}}>
        Intitule: <input type="text" ref={intitule}/>
        Duree: <input type="number" ref={duree}/>
        <input type="submit" value="Nouvelle Formation"/>
    </form>
}