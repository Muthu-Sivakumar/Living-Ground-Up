import '../css/CommentText.css'

function CommentText(){
  return(
    <>
    <span>
      <div className="text">Type comment below:</div>
      <textarea className="textBox" placeholder="Enter text here" rows="10"
                name="commentText"></textarea>
    </span>
    </>
  )
}

export default CommentText