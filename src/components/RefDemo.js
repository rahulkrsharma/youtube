import { useRef, useState } from "react";

const RefDemo = ()=>{
    const [y,setY] = useState(0);
    let x=0;
    const z = useRef(0);
    
    console.log("Rendering");
    return(
        <div className="w-96 h-96 p-8 m-8 border border-black">
            <div>
                <span>let x ={x} </span>
                <button 
                onClick={()=>{
                    x=x+1;
                    console.log("Let x ="+x);
                }
                    
                }
                
                className="p-2 m-4 border border-black bg-green-600">Increment</button>
             </div>
             <div>
                <span>Stage y ={y} </span>
                <button 
                onClick={()=>{
                    setY(y+1);
                    console.log("Let y ="+y);
                }
                    
                }
                
                className="p-2 m-4 border border-black bg-green-600">Increment</button>
             </div>
             <div>
                <span>Ref z ={z.current} </span>
                <button 
                onClick={()=>{
                    z.current = z.current+1;
                    console.log("z ="+z.current);
                }
                    
                }
                
                className="p-2 m-4 border border-black bg-green-600">Increment</button>
             </div>
        </div>
        
    )
}

export default RefDemo;