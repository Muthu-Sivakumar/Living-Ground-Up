import OneComment from "./OneComment.jsx"
import { useEffect, useState } from "react";

function ShowComments({ articleNum }){
  const [isLoading, setIsLoading] = useState(true);
  const [comments, setComments] = useState([]);
  
  async function renderComments(articleNum){
    try{
      const response = await fetch(`/api/getComments?articleNum=${articleNum}`, {method: 'GET'});
      if(response.ok){
        /* retrieve articles, parse back into usable JS */
        const comment_list = await response.json();
        window.alert(`article ${articleNum}:\n` + JSON.stringify(comment_list, null, 2));
        setComments(comment_list);
      }
      else
        console.error('Server-side error within req/res: ', response.status);
    }
    catch(e){
      console.error('Network error sending/receiving req/req: ', e);
    }
    finally{
      setIsLoading(false);
    }
  }


  useEffect(function(){
    renderComments(articleNum);
    return function(){
      window.alert("run the following cleanup operations: N/A");
    }
  }, [articleNum])


  /* below code should be a "pure" function - same I=O + no side-effects */
  return (
    <>
      {isLoading ? (
        <p>Loading comments...</p>
      ) : (
        /* render comments one-by-one*/
        comments.map((comment) => (
          <OneComment 
            key={comment._id}
            commentType={comment.commentType}
            commentTime={comment.commentTime}
            commentTitle={comment.commentTitle}
            commentText={comment.commentText}
          />
        ))
        
      )}
    </>
  )
}

export default ShowComments