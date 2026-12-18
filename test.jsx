import { useRef } from "react";
export function App(){
    const x=useRef(0);
    console.log(x);
    return x.current
}