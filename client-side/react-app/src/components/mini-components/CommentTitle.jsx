function CommentTitle(){
  return(
    <>
    <span>
      <label htmlFor="text">Title: </label>
      <textarea placeholder="Enter title here"
                name="commentTitle" rows="1"></textarea>
    </span>
    </>
  )
}

export default CommentTitle