import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/store/slices/navigationSlice";
import { useSearchParams } from "react-router-dom";
import comments from "../utils/data/comments.json"
import CommentsData from "./CommentsData";
import LiveChat from "./LiveChat";
import { addLiveMessages } from "../utils/store/slices/chatSlice";
import { getRandomMessage, getRandomUserIcon } from "../utils/helper";


const WatchVideo =()=>{
    const dispatch = useDispatch();

    const [searchParams] = useSearchParams();
    const [userSendMessage,setUserSendMessage] = useState();
    const version = searchParams.get("v");
    
    useEffect(()=>{
        dispatch(closeMenu());
    },[]);

    const sendMessage = ()=>{

        dispatch(addLiveMessages({
            userIcon:getRandomUserIcon(),
            userName:"Rahul Sharma",
            userMessage:userSendMessage
        }))

        setUserSendMessage("");
    }
   
    return(
        <div className="w-full">
            <div className="flex w-full">
                <div className="p-4 m-4 rounded-lg">
                <iframe width="1000"
                height="450" 
                src={"https://www.youtube.com/embed/"+version+"?si=I3xWCjj08HAHv4GM"}
                title="YouTube video player" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerpolicy="strict-origin-when-cross-origin" 
                allowfullscreen>

                </iframe>
                </div>
                <div className="p-2 my-8 w-full h-[450px] bg-white shadow-lg rounded-lg overflow-y-scroll">
                    <div className="h-[450px]">
                        <LiveChat className=""/>
                    </div>
                    
                </div>
               
                
            </div>
            <div className="flex">
                
            
            <div className="w-[3600px]">
                <h1 className="m-2 p-6 font-bold text-lg">Comments</h1>
                <CommentsData comments={comments}/>
            </div>
            <div className="p-2 w-full h-[100px] bg-white shadow-lg rounded-lg">
                    <input type="text" className="p-2 m-2 bg-white shadow-lg rounded-lg border-black" value={userSendMessage} onChange={(e)=>setUserSendMessage(e.target.value)} placeholder="say something"/>
                    <button className="bg-red-400 text-white p-2 m-2 rounded-lg shadow-lg" onClick={sendMessage}>Send Message</button>
            </div>
            </div>
             
            
        </div>
        
    )
}
export default WatchVideo;