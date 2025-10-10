import { useDispatch, useSelector } from "react-redux"
import { toggleMenu } from "../utils/store/slices/navigationSlice";
import { YOUTUBE_SUGGESTIONS_API } from "../utils/constants";
import { useEffect, useState } from "react";
import { cacheSearchQuery } from "../utils/store/slices/searchSlice";

const Header = ()=>{
    const [suggestions,setSuggestions] = useState([]);
    const [searchQuery,setSearchQuery] = useState("");

    const searchData = useSelector(store=>store.searchSlice);

    useEffect(()=>{
        const timer = setTimeout(() => {
            getSuggestions();
        }, 200);

    return ()=>{
        clearTimeout(timer);
    }
        
    },[searchQuery])

    const dispatch = useDispatch();
    const handleMenuClick = ()=>{
        dispatch(toggleMenu());
    }

    const handleAutoSuggestions = (query)=>{
        console.log(query);
        //getSuggestions(query);
        setSearchQuery(query);
    }

    const onFocusOut = ()=>{
        setSearchQuery("");
        setSuggestions([]);
    }

    const getSuggestions = async ()=>{
         if(Object.keys(searchData).includes(searchQuery))
         {
             console.log(searchData[searchQuery]);
             setSuggestions(searchData[searchQuery]);
         } 
         else
            {
            const data = await fetch(YOUTUBE_SUGGESTIONS_API + searchQuery);
            const json = await data.json();
            console.log(json);
            setSuggestions(json[1]);
            dispatch(cacheSearchQuery({[searchQuery]:json[1]}))
         }
    }

    return (
        <div className="grid grid-flow-col shadow-lg py-3 px-2">
            <div className="flex col-span-2 ">
                <img onClick={()=>{handleMenuClick()}} className="w-10 cursor-pointer" alt="hamberger-menu" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Hamburger_icon.svg/1200px-Hamburger_icon.svg.png"/>
                <img className="w-24"  alt="youtube-logo" src="https://www.nicepng.com/png/detail/940-9401665_television-show-icons-youtube-subscribe-computer-video-logo.png"/>
            </div>
            <div>
                 <div className="col-span-9 py-4 ">
                <input 
                className=" w-1/2 border-2 border-black rounded-l-3xl "
                 type="text"
                 value={searchQuery}
                 onBlur={onFocusOut}
                 onChange={(e)=>
                    handleAutoSuggestions(e.target.value)
                 }
                 />

                <button className="border-2 border-black rounded-r-3xl  w-16 bg-purple-400">🔍</button>
            </div>
            <div className="absolute bg-white w-80">
                <ul>
                    {suggestions.map(suggestion=>  <li key={suggestion}> 🔍 {suggestion}</li>)}

                </ul>
            </div>
            </div>
           
            <div className="col-span-1 ">
                 <img className="w-10" alt="useraccount-logo" src="https://cdn3.iconfinder.com/data/icons/pretty-office-part-2/256/Personal_information-512.png"/>
            </div>
            
            
           
        </div>
    )
}
export default Header;