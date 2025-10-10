import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const SideBar = ()=>{
    const isMenuOpen = useSelector(store=>store.navSlice.isMenuOpen);
    if(!isMenuOpen) return null;
    return(
        <div className="p-2 m-2 shadow-lg">
            <ul>
                <Link to={"/"}><li className="font-bold cursor-pointer">Home</li></Link>
                <li>Shorts</li>
                <li>Subscriptions</li>
            </ul>
            <h1 className="font-bold text-2xl pt-2">You</h1>
            <ul>
                <li>History</li>
                <li>Playlists</li>
                <li>Watch later</li>
                <li>Liked videos</li>
            </ul>
            <h1 className="font-bold text-2xl pt-2">Subscriptions</h1>
            <ul>
                <li>Music</li>
                <li>Videos</li>
                <li>Gaming</li>
                <li>News</li>
            </ul>
            <h1 className="font-bold text-2xl pt-2">Explore</h1>
            <ul>
                <li>Shopping</li>
                <li>Music</li>
                <li>Movies</li>
                <li>Live</li>
                <li>Gaming</li>
                <li>News</li>
                <li>Sports</li>
                <li>Courses</li>
                <li>Fashion & Beauty</li>
                <li>Podcasts</li>
            </ul>
            <h1 className="font-bold text-2xl pt-2">More from YouTube</h1>
            <ul>
                <li>YouTube Premium</li>
                <li>YouTube Music</li>
                <li>YouTube Kids</li>
                <li>Settings</li>
                <li>Report history</li>
                <li>Help</li>
                <li>Send feedback</li>
            </ul>
        </div>
    )
}

export default SideBar;