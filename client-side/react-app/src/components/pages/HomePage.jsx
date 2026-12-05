import '../css/BoxMain.css'
import TitleMain from '../mini-components/TitleMain.jsx'
import Navbar from '../mini-components/Navbar.jsx'
import '../css/BoxSub.css'
import TitleSub from '../mini-components/TitleSub.jsx'
import TitleSection from '../mini-components/TitleSection.jsx'
import Paragraph from '../mini-components/Paragraph.jsx'
import End from '../mini-components/End.jsx'
import Footer from '../mini-components/Footer.jsx'
import campfire from '../images/campfire.jpg'
import '../css/HomePage.css'

function HomePage(){
  const p1 = `I made Living Ground Up to share my views on what
    constitutes a quality life. This site is split between two broad 
    ideas: how people can achieve peace of mind and what creates joy.
    These broad topics are umbrellas to sub-topics, explained in their 
    own pages.`;

  const p2 = `Without security, someone's wellbeing is at risk from
    unpredictable events like medical bills or house floods. Without
    independence, your wellbeing rests on external sources like a job
    you don't like or a roommate you don't want. That is why I believe
    safety nets are so important to our overall wellbeing.`;
  const p3 = `A safety net means you aren't living precariously and
    can stand on your own feet. It means stability, disaster 
    protection, and ultimately contributes to your peace of mind.`;
  const p4 = `Having the independence and security from safety nets
    is great, but I wouldn't say just that alone is all it takes
    to live a fulfilled life. There are things that bring feelings
    of deep contentment and appreciation for the world around you.
    As a shorthand, I use "Joy" as an umbrella to describe these
    things. Experiencing these things is what makes us look fondly
    at the life we've lived, are living, and will live.`;
    
  const p5 = `Not too long ago I was developing a website called
    "Solar Media", named as a play on the growing "Solarpunk" movement.
    To briefly explain, "Solarpunk" can be loosely defined as a vision
    for a future that centers around sustainable technology,
    living in harmony with nature, and stronger communities.
    The website was designed to foster a community of Solarpunk
    enthusiasts and share how we can reach that vision.`;
  const p6 = `As I developed Solar Media's website I realized I didn't
    care so much about Solarpunk itself. Instead, I cared about how
    Solarpunk motivates people to push for a future they want to see.
    As a result, I wanted to create a blog to share my views on what
    makes a happy life.`;

  return (
    <>
      <div className="BoxMain">
        
        <TitleMain />
        <Navbar />
        <div className="BoxSub">
          <TitleSub title='Welcome!' />
          <TitleSection title='What is "Living Ground Up"?' />
          <Paragraph para={p1} />
          <br />
          <TitleSection title='Peace of Mind and Joy' />
          <div className='pageSplit_1'>
            <div className='txt_1'>
              <Paragraph para={p2} />
              <Paragraph para={p3} />
              <Paragraph para={p4} />
            </div>
            <div className="homeImg">
              <img className='img_1' src={campfire}/>
            </div>
          </div>
          <br />
          <TitleSection title='How I started this site' />
          <Paragraph para={p5} />
          <span><b>I encourage you to check it out for yourself - you may like what you find!</b></span>
          <Paragraph para={p6} />
        </div>
        <br />
        <End />

        <Footer />

      </div>
    </>
  )

}

export default HomePage