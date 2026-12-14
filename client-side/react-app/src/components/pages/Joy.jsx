import '../css/BoxMain.css'
import TitleMain from '../mini-components/TitleMain.jsx'
import Navbar from '../mini-components/Navbar.jsx'
import '../css/BoxSub.css'
import TitleSub from '../mini-components/TitleSub.jsx'
import TitleSection from '../mini-components/TitleSection.jsx'
import Paragraph from '../mini-components/Paragraph.jsx'
import Article3 from '../articles/Article3.jsx'
import Article4 from '../articles/Article4.jsx'
import '../css/ArticleButton.css'
import { useState } from 'react'
import WriteCommentMenu from '../mini-components/WriteCommentMenu.jsx'
import ShowComments from '../mini-components/ShowComments.jsx'

function GenuineJoy(){

  const p1 = `Anything that brings contentment and appreciation in
    our lives is what I consider "Joy".`;

  const p2 = `Below are my self-described categories of Joy:`;
  const p3 = `Physical joys refer to anything that brings us 
    contentment/appreciation through our physical interaction with 
    the world. These include athletic expression, handiwork, honing
    a craft, and spending time in Nature.`;
  const p4 = `Non-Physical joys are the things we experience that 
    bring us a sense of contentment/appreciation. Some examples
    include the company of great people, broadening our perspectives,
    and having a healthy routine.`;

  const [showA1, setShowA1] = useState(true);
  const [showA2, setShowA2] = useState(true);

  return (
    <>
      <div className="BoxMain">
        
        <TitleMain />
        <Navbar />
        <div className="BoxSub">

          <TitleSub title='Joy' />
          <TitleSection title='What is "Joy"?' />
          <Paragraph para={p1}/>

          <TitleSection title='Subcategories of Joy' />        
          <Paragraph para={p2}/>
          <ol>
            <li>Physical</li>
            <Paragraph para={p3} />
            <li>Non-Physical</li>
            <Paragraph para={p4} />
          </ol>
            
          <br />
          <br />
          <TitleSection title='Articles' />
          <p></p>
          <button className='articleBtn'
            onClick={() => setShowA1(!showA1)}>
              Physical Joy - On Honing a Craft
          </button>
          <div style={{display: showA1 ? 'none':'block'}}>
            <Article3 />
            <WriteCommentMenu articleNum={3}/>
            <ShowComments articleNum={3}/>            
          </div>

          <button className='articleBtn'
            onClick={() => setShowA2(!showA2)}>
              Non-Physical Joy - On Healthy Routines
          </button>
          <div style={{display: showA2 ? 'none':'block'}}>
            <Article4 />
            <WriteCommentMenu articleNum={4}/>
            <ShowComments articleNum={4}/>
          </div>
        </div>
        <br />

      </div>
    </>
  )

}

export default GenuineJoy