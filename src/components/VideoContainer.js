import { useEffect, useState } from "react";
import { YOUTUBE_VIDEO_API } from "../utils/constants";
import VideoCard, { VideoCardTrailer } from "./VideoCard";

const VideoContainer = ()=>{
    const [popularVideos,setPopularVideos] = useState(null);


    useEffect(()=>{

        getPopularVideos();

    },[]);

    const getPopularVideos = async ()=>{
        const data = await fetch(YOUTUBE_VIDEO_API);
        const json = await data.json();
        setPopularVideos(json.items);

    }
    
    if(!popularVideos) return null;
    const trailerVideos = popularVideos.filter(video=>video.snippet.description.includes("trailer"));
    const miscVideos = popularVideos.filter(video=>!video.snippet.description.includes("trailer"));

    return (
        <div className="flex flex-wrap">
            {

                trailerVideos.map((video)=>
                       <VideoCardTrailer key={video.id} info={video}/>
                )
            }
            {

                miscVideos.map((video)=>
                       <VideoCard key={video.id} info={video}/>
                )
            }
        
        </div>
    )
}
export default VideoContainer;