import '../css/BoxMain.css'
import TitleMain from '../mini-components/TitleMain.jsx'
import Navbar from '../mini-components/Navbar.jsx'
import '../css/BoxSub.css'
import TitleSub from '../mini-components/TitleSub.jsx'
import TitleSection from '../mini-components/TitleSection.jsx'
import Paragraph from '../mini-components/Paragraph.jsx'
import End from '../mini-components/End.jsx'


function HomePage(){
  const p1 = `I made Living Ground Up to share my views on what
					constitutes a quality life.`;
  const p2 = `This site is split between two broad ideas: how people
					can achieve peace of mind and what creates genuine joy. These
          broad topics are umbrellas to sub-topics.`;

  const p3 = `In my view, people's default state is contentment. When
					life's problems bare their fangs, you move from a state of
					contentment to a state of panic/fear/anxiety/etc. If these
					problems become long-term, your life is tainted with
					negative undertones. You may enjoy yourself temporarily, but
					when those positive feelings are gone you return to that
					negative base state.`;
  const p4 = `That is why I believe safety nets are so important to
              our overall well-being.`;
  const p5 = `A safety net means you are aren't living precariously and
          can stand on your own feet without someone else's help. It
          offers stability and disaster protection, and ultimately,
        peace of mind.`;
  const p6 = `To be precise, what I am describing is a "tangible" peace
          of mind. These are things that, on paper, provide a safety
          net to someone and offer freedom to how we can live our lives.
          Things like stable housing, financial cushions, and a healthy
          body fall into this category.`;
  const p7 = `While I will write about developing a "tangible" safety
          net, devloping the mind is still important. Learning new 
          philosophies, listening to different perspectives, and talking
          to people are all important ways to develop a "mental safety 
          net".`
  const p8 = `Having faith your mind will find peace in hardship is
          important to feeling secure in our daily lives. However,
          we can't say for certain how we will react to first-time
          circumstances. That is why I want to write about how people
          can develop their own, tangible safety nets.`;

  const p9 = `From my limited life experience (22 years y/o), I think
          joy comes from a few items. Close bonds with respectful people,
          opportunities to meet new people, access to third spaces, 
          cultivating the body/mind/spirit, dedication to a craft,
					spontaneity, and an appreciation of the natural world are what
          I believe bring true joy.`;
  const p10 = `While these ideas may seem arbitrarily chosen and
          non-exhaustive, I can say these concepts are the root of
          what has given me immense joy.`;
  const p11= `This kind of genuine joy is not mutually exclusive to
          the peace of mind described in the previous section, but it
          can definitely be diminished when someone's peace of mind
          has gaps.`;
  
  const p12 = `Not too long ago I was developing a website called "Solar
					Media", named as a play of the growing "Solarpunk" movement.
					The website was designed to foster a community of Solarpunk
					enthusiasts and share how we can reach that vision. To
					quickly brief, "Solarpunk" can be loosely defined as a vision
					for future that centers around sustainable technology,
          living in harmony with nature, and stronger communities.`;
  const p13 = `It should also be noted that there isn't a single formal
					definition of Solarpunk. In fact, I believe a lot of
					Solarpunk's value isn't in the specifics of what it stands
					for but rather how it motivates people to push for a future
					they want to see.`;
  const p14 = `As I developed Solar Media's website I realized I didn't
          care so much about Solarpunk. Instead, I cared about how
          Solarpunk's ideas could protect and bring joy in people's
          lives.`;
  const p15 = `Understanding this, I am developing this site to focus my
					efforts towards what I truly care about - peace of mind and
					genuine joy.`;

  return (
    <>
      <div className="BoxMain">
        
        <TitleMain />
        <Navbar />
        <div className="BoxSub">
          <TitleSub title='Welcome!' />
          <TitleSection title='What is "Living Ground Up"?' />
          <Paragraph para={p1} />
          <Paragraph para={p2} />
          <TitleSection title='Peace of Mind' />
          <Paragraph para={p3} />
          <Paragraph para={p4} />
          <Paragraph para={p5} />
          <Paragraph para={p6} />
          <Paragraph para={p7} />
          <Paragraph para={p8} />
          <TitleSection title='Genuine Joy' />
          <Paragraph para={p9} />
          <Paragraph para={p10} />
          <Paragraph para={p11} />
          <TitleSection title='How I started this site' />
          <Paragraph para={p12} />
          <Paragraph para={p13} />
          <span><b>I encourage you to check it out for yourself - you may like what you find!</b></span>
          <Paragraph para={p14} />
          <Paragraph para={p15} />
        </div>
        <End />

      </div>
    </>
  )

}

export default HomePage