import CommentType from './CommentType.jsx'
import CommentTime from './CommentTime.jsx'
import CommentTitle from './CommentTitle.jsx'
import CommentText from './CommentText.jsx'
import '../css/WriteCommentMenu.css'
import {useState} from 'react';


/* client sends HTTP req to server */
async function sendData(formElement, articleNum){

  /* FormData natively reads from a <form> element */
  const formData = new FormData(formElement);
  formData.append("articleNum", articleNum);

  /* try HTTP req, wait for response */
  const path = "/api/sendComment";
  try{
    const response = await fetch(path, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      /* FormData obj -> .js obj (key-value pair) -> JSON str */
      body: JSON.stringify(Object.fromEntries(formData)),
    });
    
    /* if status code 200-299 */
    if(response.ok){
      const msg = await response.text();
      window.alert(msg);
    }else{ 
      console.error('Server-side error within req/res: ', response.status);
    }

  }
  catch(e){
    console.error('Network error sending/receiving req/res: ', e);
  }

}

/*
  stop form submission
  supply the <form> that called the event
*/
function overrideSubmit(event, articleNum){
  event.preventDefault();
  sendData(event.currentTarget, articleNum);
}

function WriteCommentMenu({ articleNum }){
  const [isShow, setIsShow] = useState(true);

  return(
    <>
      
      <button className="openClick" style={{'--show': isShow? "block":"none"}}
        onClick={() => setIsShow(false)}>
        Write Comment
      </button>

      <div className="writeCommentMenu" style={{'--show': isShow? "none":"block"}}>

        {/* title + "X" */}
        <div className="topBar">
          <h2 className="title">Write Comment</h2>
          <span className="close" onClick={() => setIsShow(true)}>
            X
          </span>
        </div>
        
        {/* input menu */}
        <form onSubmit={(event) => overrideSubmit(event, articleNum)}>
          <div className='CommentAttributes'>
            <CommentType />
            <CommentTime />
            <CommentTitle />
          </div>
          <br />
          <CommentText />
          <br />
          <button className="submit" type='submit'>Submit</button>
        </form>

      </div>

    </>
  )
}

export default WriteCommentMenu