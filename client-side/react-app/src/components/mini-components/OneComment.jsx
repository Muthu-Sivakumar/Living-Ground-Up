import '../css/OneComment.css'


function OneComment({commentType, commentTime, commentTitle, commentText}){
  return(
    <>
      <div className='articleBox'>
        <div className='topLeft'>
          <span className='attr'>
            <span>
              <span className='attrFormat'>Type:</span>
              <span> {commentType}</span>
            </span>
            <span>
              <span className='attrFormat'>Time:</span>
              <span> {commentTime}</span>
            </span>
          </span>
        </div>
        <div className='midBar'>
          <h3 className='mid'>{commentTitle}</h3>
        </div>
        <div className='botBar'>
          <span className='bot'>
            {commentText}
          </span>
        </div>
      </div>
    </>
  )
}

export default OneComment