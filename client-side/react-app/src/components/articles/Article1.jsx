import food from "../images/food.jpg"
import '../css/Article1.css'
import Paragraph from '../mini-components/Paragraph'

function Article1(){
  const p1 = `Maintaining your health is possibly one of the most
    important things you can do for yourself. I forgot the origin
    and exact phrase, but the saying is "you can have all the
    problems in the world, but once your health is bad, that's the
    only problem you ever think of". Once your health reaches a critical
    point, your entire life comes to a halt.`;
  const p2 = `In my case, I've had severe eczema throughout college.
    Consuming just one wrong meal could set off a flare-up during 
    the day and I had to be careful how much I sweat or I'd risk
    hives. After nearly four years I finally found the right medication
    and regained my "cushion". Without this cushion, maintaining
    employment would not have been possible.`;
  const p3 = `Even though my eczema wasn't linked to obvious poor habits
    like consuming junk food, I hope it illustrates just how deeply
    a thin health cushion can wreck your life.`
  const p4 = `Remember - it is always easier to maintain something 
    than to rebuild it. Simple things like a sleep schedule, mindful
    diet, and a consistent exercise routine are enough to prevent many
    serious, long-term issues. Visit your doctor regularly, and
    get routine labs checked when possible - you could save yourself
    a lot of trouble later on!`;

  return(
    <>
      <div className='pageSplit_3'>
        <div className='txt_3'>
          <h2>On Maintaining Health</h2>
          <Paragraph para={p1}/>
          <Paragraph para={p2}/>
          <Paragraph para={p3}/>
          <Paragraph para={p4}/>
        </div>
        <div className="peaceImg">
          <img className='img_3' src={food}/>
        </div>
      </div>
    </>
  )
}

export default Article1