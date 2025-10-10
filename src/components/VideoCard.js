import { Link } from "react-router-dom";

const VideoCard = ({info})=>{
    const {snippet,statistics} = info;
    const {thumbnails,channelTitle,title} = snippet;
    return(
        <div className="p-2 m-2 shadow-lg w-72">
           <Link to={"watch?v="+info.id}><img className="h-52 w-72 rounded-lg cursor-pointer" alt="video thumnail" src={thumbnails?.high?.url}/></Link>  
            <ul>
                <li className="font-bold text-lg">{title}</li>
                <li className="">{channelTitle}</li>
                <li className="">{statistics?.viewCount} views</li>
            </ul>
        </div>
    )
}

export const VideoCardTrailer =({info})=>{
    return(
        <div>
            <span className="font-bold absolute py-3 px-3 mx-4 mt-4  text-white rounded-l bg-red-400">Trailer</span>
            <VideoCard key={info.id} info={info}/>
        </div>
   
    )
}

export default VideoCard;