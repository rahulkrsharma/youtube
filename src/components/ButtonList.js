const ButtonList = ()=>{
    const buttons =["All","Podcasts","Software Engineering","Recruitment","Mutual funds","Music","News","Ai","Test Cricket","APIs","Watched"];
    return(
        <div>
            {
                buttons.map((button)=>
                <button className="py-2 px-1 m-2 bg-gray-100 rounded-lg">{button}</button>
                )
            }

        </div>    
    )
}
export default ButtonList;