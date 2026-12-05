import Paragraph from "../mini-components/Paragraph"
import microgreen from "../images/microgreen.jpeg"
import '../css/Article2.css'

function Article2(){
  const p1 = `Growing your own food is one way to regain independence
    in your life. Admittedly, I don't think turning your head from the
    produce section will be nearly as impactful as something like 
    having multiple streams of income. Still, I think growing your own
    food is a low-effort intro towards self-sufficiency and makes you
    mindful of the external sources you rely on.`;
  const p2 = `Regardless of how large your living space is, growing
    food is still possible. A few years ago I wanted to grow my own
    food out of curiosity. I didn't want to spend time digging up dirt
    or handling fertilizer, so I grew microgreens. Microgreens are
    seeds of vegetables that can be harvested and consumed right after
    they sprout. The setup is as simple as it gets: a tray, nutritious
    dirt, a consistent light source, and twice-daily watering. Using my
    night lamp, dirt and microgreen seeds from a local store, and trays
    from Amazon, we had a dense bunch of vegetation within 2 weeks (see
    image)!`;
  const p3 = `For the next week we used this as a garnish to our
    meals, mixing it with yogurt and some Indian soups. I had my fun
    growing them and stopped since then. With no experience and little
    setup time, I was able to grow vegetables on the floor. This can
    easily scale up, and it serves as a great intro to growing your own
    food. It doesn't have to end here - there are options like aquaponics,
    garden beds, and more that fit your specific wants and constraints.
    You should try it out!`;
  
  return(
    <>

      <div className='pageSplit_4'>
        <div className='txt_4'>
          <h2>On Growing Food</h2>
          <Paragraph para={p1}/>
          <Paragraph para={p2}/>
          <Paragraph para={p3}/>
        </div>
        <div className="peaceImg2">
          <img className='img_4' src={microgreen}/>
        </div>
      </div>
    </>
  )
}

export default Article2