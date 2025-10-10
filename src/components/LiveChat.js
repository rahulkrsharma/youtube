import { useEffect, useState } from "react";
import Chat from "./Chat";
import { useDispatch, useSelector } from "react-redux";
import { addLiveMessages } from "../utils/store/slices/chatSlice";
import { getRandomMessage,getRandomName,getRandomUserIcon } from "../utils/helper";



const LiveChat = ()=>{
    const [message,setMessage] = useState({});
    const dispatch = useDispatch();
    const liveMessages = useSelector(store=>store.chat.message);

    const fetchMessages = ()=>{
        const message = {
                userIcon:getRandomUserIcon(),
                userName:getRandomName(),
                userMessage:getRandomMessage()
            };

            setMessage(message);
            dispatch(addLiveMessages(message));
            return message;
    }
    useEffect(()=>{

        const interval = setInterval(() => {
             const message = fetchMessages();
             //console.log(message);
        }, 2000);

        return ()=>{
            clearInterval(interval);
        }
    },[]
    )
    return(
        <div >
            <h1 className="font-bold">Live Chat</h1>
            {
                liveMessages.map((message)=> 
                <Chat  className="px-2" userIcon={message.userIcon} userName={message.userName} userMessage={message.userMessage}  />)
            }
           
        </div>
    )
}

export default LiveChat;