import Comment from "./Comment";

const CommentsData =({comments})=>{
    console.log(comments);
    return(
        <div>
            { comments.map(comment=>
                    <Comment commentDesc = {comment}/>   
            )}
         
        </div>
    )
}
export default CommentsData;  