import { Voiture } from "./Voiture";

export function ListVoitures({Voitures,setVoitures}){

    return <div>
        {Voitures.map(x=><Voiture Voiture={x} Voitures={Voitures} setV={setVoitures}/>)}
    </div>
}