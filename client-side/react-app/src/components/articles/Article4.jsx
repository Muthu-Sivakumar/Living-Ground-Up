import Paragraph from '../mini-components/Paragraph'

function Article4(){
  const p1 = `To preface, I am both a terrible and great
    spokesperson to speak on healthy routines. Since high school
    I haven't had a consistent sleep schedule, and I don't properly
    allocate time in advance for my daily activities. However, I have had periods of my life where I had
    a strong routine. As such, I can give a comparison to life with
    and without a routine.`;
  const p2 = `Firstly, having a routine creates mental/emotional
    predictability. Referring back to when I played tennis in high
    school, I played for 1-2 hours after school every day. Knowing
    the activity I had coming after school for four years straight
    created a pocket of stability in my life. No matter how stressful
    life may have been during that time, that few-hour pocket was
    something I knew I didn't have to mentally manage.`;
  const p3 = `Extrapolating from that example, having more parts of
    the day set in routine means more parts of the day you don't have
    to mentally manage. In other words, I can focus more on what I
    enjoy, focus more on work, or have more parts of the day to look
    forward to. Speaking on the phases of life where my sleep routine
    was in shambles, I can say having extreme randomness for even
    one day not only stresses you for just that day, but even the day
    after. Repeatedly following this is not a recipe towards joy.`;

  return(
    <>
      <h2>On Healthy Routines</h2>
      <Paragraph para={p1}/>
      <Paragraph para={p2}/>
      <Paragraph para={p3}/>
      <br />
      <br />
    </>
  )
}

export default Article4