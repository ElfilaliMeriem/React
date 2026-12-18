import {Tetre} from "./tetre"
import {Lister} from "./lister"
import {Ajouter} from "./ajouter"
import {Recherche} from "./recherche"
import {role,utilisateurs} from "./data"
import { useState } from "react"
export function App(){
    const [rch,setrch]=useState("");
    const [list,setlist]=useState(utilisateurs);
    const[ut,setut]=useState(list.filter(x=>x.role.toLowerCase().includes(rch.toLowerCase())));
    const [m,setm]=useState({});
    const [btn,setbtn]=useState("Ajouter");
    return <div>
        <Tetre tetre="liste des utilisateurs"/>
        <Recherche setrechereche={setrch}/>
        <Lister liste={ut} setl={setut}/>
        <Ajouter setl={setlist} l={list} r={role}/>
    </div>
}