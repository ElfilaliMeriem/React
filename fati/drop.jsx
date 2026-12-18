import { useDispatch } from "react-redux";
export function Drop(props) {
    const dispatch = useDispatch();
    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            gap: "5px"
        }}>
            <p>{props.titre}</p>
            <select onChange={(e)=>dispatch(props.setchamp(e.target.value))}>
                {props.list.map((x, i) => (
                    <option key={i}>
                        {x}
                    </option>
                ))}


            </select>
                    
            
        </div>
    );
}
