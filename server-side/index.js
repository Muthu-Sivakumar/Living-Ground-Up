import express from 'express'
import logger from 'morgan'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {Comment_DB} from './mongodb.js'

/* the express server instance listening to a single port */
const app = express();

/* 
when client asks for a file
  get the file's path on this server
  strip the file's name to get dir's name
  append 'static' to dir's name to initiate search for all files
*/
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(logger('dev'));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client-side/react-app/dist')));


/*
send to MongoDB
print key-value iterable (.js obj)
send status code in response
send JSON in response (.js obj -> JSON str) 
*/
app.post("/api/sendComment", async function (req, res){
  try{
    const newComment = {
      commentType: req.body.commentType,
      commentTime: req.body.commentTime,
      commentTitle: req.body.commentTitle,
      commentText: req.body.commentText,
      articleNum: Number(req.body.articleNum)
    };
    const Comment_Collection = await Comment_DB.collection("Comment_Collection");
    const result = await Comment_Collection.insertOne(newComment);
    console.log("MongoDB response after adding comment: \n\n", result, "\n");
    res.status(200).send('received comment');
  }
  catch(e){
    console.error(e);
    res.status(500).send("error sending data to mongodb");
  }
  console.log("article sent: \n\n", req.body);
});

app.get("/api/getComments", async function(req, res){
  /* retrieve articles, save to res */
  try{
    const articleNum = Number(req.query.articleNum);
    
    const comments = await Comment_DB.collection('Comment_Collection')
      .find({ articleNum })
      .sort({ _id: -1 })
      .toArray();
    /* send JSON as network text, set header to JSON */
    res.json(comments);
    console.log("COMMENTS\n", comments);
  }
  /* errors during retrieval */
  catch(e){
    console.error(e);
    res.status(500).send('error retrieving MongoDB documents');
  }
  console.log("GET complete");
});

/* 
  fallback - used on page refresh
    rebuilds page, react-router sees browser URL, then maps to page routes
*/
app.get('/{*anyWebPage}', function(req, res){
  res.sendFile(path.join(__dirname, '../client-side/react-app/dist/index.html'));
});

/* run the express server on port 5000 */
app.listen(5000);