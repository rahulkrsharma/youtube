import { useMemo, useState } from "react";
import {nthPrime} from "../utils/helper";

const HooksDemo = ()=>{
    const [primeValue,setPrimeValue]= useState(0);
    const [isDark,setIsDark] = useState(false);

    const CalculatePrime = (value)=>{
        const primedata = useMemo(() => nthPrime(value),[primeValue]); 
        setPrimeValue(primedata);
    }
     console.log("Rendering");
    return(
        <div className={isDark ? "p-16 m-8 border border-black shadow-lg w-96 h-96 bg-gray-600 text-white":"p-16 m-8 border border-black shadow-lg w-96 h-96 bg-white text-black"}>
            <button 
            onClick={()=>{
                setIsDark(!isDark);
            }}
            className="p-2 m-2 border border-black shadow-lg">Dark Theme</button>
            <input 
            value={primeValue}
            onChange={(e)=>CalculatePrime(e.target.value)}
            placeholder="Calculate nth prime" 
            className=
            {isDark ? "p-2 m-2 border border-black text-black":"p-2 m-2 border border-black"} type="text" />
            <span className="m-8 p-6">Nth Prime is {primeValue}</span>
        </div>
    )
}

export default HooksDemo;