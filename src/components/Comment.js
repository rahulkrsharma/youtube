import CommentsData from "./CommentsData";

const Comment = ({commentDesc})=>{

    const {userIcon,userId,comment,replies} = commentDesc;
    return(
        <div className="shadow-lg">
            <div className="flex px-2">
                <img className="h-12 w-12" src={userIcon} alt="userIcon"/>
                <span className="font-bold p-1 m-2">{userId}</span>
            </div>
            <div className="flex-col">
                <span className="p-14">{comment}</span>
            </div>
            <div className="px-10">
                 {replies && <><span className="font-bold">replies</span>
                  <CommentsData comments={replies} /></> }
            </div>
        </div>
    )

}
export default Comment;