
const Chat = ({userIcon,userName,userMessage})=>{
    return(
        <div className="flex m-2">
           <img className="h-8 w-8"  alt="userIcon" src ={userIcon}/>
           <span className="text-gray-500 px-2">{userName}</span>
           <span>{userMessage}</span>
        </div>
    )
}

export default Chat;