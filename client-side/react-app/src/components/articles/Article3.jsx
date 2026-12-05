import messi from "../images/messi.jpg"
import '../css/Article3.css'
import Paragraph from '../mini-components/Paragraph'

function Article3(){
  const p1 = `Whether it be in tennis, poker, or video games, 
    spending time in deep focus towards honing a craft
    has created some of the most fulfilling periods of my life.`;
  const p2 = `Improving my craft involves a combination of
    problem-solving, flow state, and achievement. This mixture of 
    experiences creates a unique experience in the present moment
    that can't be found in other avenues of life.`;
  const p3 = `Aside from the present moment experience, sustained
    dedication towards a craft is a great way to learn about who you
    really are. How easily you give up, what kinds of things you
    enjoy, and even parts of your personality you aren't aware of
    reveal themselves when working on a craft.`;

  return(
    <>
      <div className='pageSplit_2'>
        <div className="joyImg">
          <img className='img_2' src={messi}/>
        </div>
        <div className='txt_2'>
          <h2>On Honing a Craft</h2>
          <Paragraph para={p1}/>
          <Paragraph para={p2}/>
          <Paragraph para={p3}/>
        </div>
      </div>
      <br />
      <br />
    </>
  )
}

export default Article3