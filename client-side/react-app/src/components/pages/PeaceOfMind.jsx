import '../css/BoxMain.css'
import TitleMain from '../mini-components/TitleMain.jsx'
import Navbar from '../mini-components/Navbar.jsx'
import '../css/BoxSub.css'
import TitleSub from '../mini-components/TitleSub.jsx'
import TitleSection from '../mini-components/TitleSection.jsx'
import Paragraph from '../mini-components/Paragraph.jsx'
import Article1 from '../articles/Article1.jsx'
import Article2 from '../articles/Article2.jsx'
import '../css/ArticleButton.css'
import { useState } from 'react'
import WriteCommentMenu from '../mini-components/WriteCommentMenu.jsx'
import ShowComments from '../mini-components/ShowComments.jsx'


function PeaceOfMind(){
  const p1 = `My definition of "Peace of Mind" is the sense of 
    security and independence you get from safety nets.`;

  const p2 = `Below are my self-described categories of safety nets
    that contribute to someone's Peace of Mind:`;
  const p3 = `A cushion safety net gives someone security in the case
    of an unforeseen event. This can include having extra in a monthly
    budget, taking care of your body, and having a financial cushion
    for emergencies.`;
  const p4 = `A self-sufficient safety net reduces your reliance on an
    external source. This can look like multiple incomes to rely less
    on a job, setting up a home grid, and growing your own vegetables.`;

  const [showA1, setShowA1] = useState(true);
  const [showA2, setShowA2] = useState(true);

  return (
    <>
      <div className="BoxMain">
        
        <TitleMain />
        <Navbar />
        <div className="BoxSub">

          <TitleSub title='Peace of Mind' />
          <TitleSection title='What is "Peace of Mind"?' />
          <Paragraph para={p1} />
          <TitleSection title='Subcategories of Peace of Mind' />
          <Paragraph para={p2} />
          <ol>
            <li>Cushion</li>
            <Paragraph para={p3} />
            <li>Self-sufficient</li>
            <Paragraph para={p4} />
          </ol>

          <br />
          <br />
          <h2 style={{textAlign: 'center'}}>Articles</h2>
          <button className='articleBtn'
            onClick={() => setShowA1(!showA1)}>
              Peace of Mind (Cushion) - On Maintaining Health
          </button>
          <div style={{display: showA1 ? 'none':'inline'}}>
            <Article1 />
            <WriteCommentMenu articleNum={1}/>
            <ShowComments articleNum={1}/>
          </div>
          
          <button className='articleBtn'
            onClick={() => setShowA2(!showA2)}>
              Peace of Mind (Self-sufficient) - On Growing Food
          </button>
          <div style={{display: showA2 ? 'none':'inline'}}>
            <Article2 />
            <WriteCommentMenu articleNum={2}/>
            <ShowComments articleNum={2}/>
          </div>
          
        </div>
        <br />

      </div>
    </>
  )

}

export default PeaceOfMind