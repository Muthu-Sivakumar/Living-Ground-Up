import OneArticle from "./OneArticle.jsx"
import { useEffect, useState } from "react";

function ShowArticles(){
  const [isLoading, setIsLoading] = useState(true);
  const [articles, setArticles] = useState([]);
  
  async function renderArticles(){
    try{
      const response = await fetch("/api/getArticles", {method: 'GET'});
      if(response.ok){
        /* retrieve articles, parse back into usable JS */
        const article_list = await response.json();
        window.alert(JSON.stringify(article_list, null, 2));
        setArticles(article_list);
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
    renderArticles();
    return function(){
      window.alert("run the following cleanup operations: N/A");
    }
  }
  , [])


  /* below code should be a "pure" function - same I=O + no side-effects */
  return (
    <>
      {isLoading ? (
        <p>Loading articles...</p>
      ) : (
        /* render articles one-by-one*/
        articles.map((article) => (
          <OneArticle 
            articleType={article.articleType}
            articleTime={article.articleTime}
            articleTitle={article.articleTitle}
            articleText={article.articleText}/>
        ))
        
      )}
    </>
  )
}

export default ShowArticles