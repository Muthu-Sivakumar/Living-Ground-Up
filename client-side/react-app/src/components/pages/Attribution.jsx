import '../css/BoxMain.css'
import TitleMain from '../mini-components/TitleMain.jsx'
import Navbar from '../mini-components/Navbar.jsx'
import '../css/BoxSub.css'
import TitleSub from '../mini-components/TitleSub.jsx'
import TitleSection from '../mini-components/TitleSection.jsx'
import '../css/Attribution.css'
import Footer from '../mini-components/Footer.jsx'

function Attribution(){
  return (
    <>
      <div className="BoxMain">
        
        <TitleMain />
        <Navbar />
        <div className="BoxSub">
          <TitleSub title='Attributions' />
          
          <TitleSection title="Website's Icon in Browser Tab" />
          <p>Pixel art potted plant (I altered background opacity to 0%) - 
              <a href="https://www.magnific.com/free-vector/flat-
              design-flower-pixel-art-illustration_23320730.htm"
              target='_blank'>
                Image by magnific
              </a>
          </p>
          <TitleSection title="About This Site" />
          <p>Campfire Pixelart - <a href="https://www.magnific.com/free-vector/pixel-art-vacation-background_29019073.htm#fromView=search&page=1&position=0&uuid=ddd75a76-8978-49fb-8245-e059711477f2&track=ais_hybrid&query=Pixel+campfire">Image by pikisuperstar on Magnific</a></p>

          <TitleSection title="Living with Peace of Mind" />
          <p>Image of Healthy Food Array - <a href="https://www.magnific.com/free-vector/flat-design-pixel-art-food-illustration_38680532.htm#fromView=search&page=1&position=29&uuid=b913848d-b642-4888-b3e3-9a8a1c79af9a&track=ais_hybrid&query=pixel+art+fruit">Image by Magnific</a></p>
          <p>Image of Microgreens - taken by me</p>
          <TitleSection title="Living with Joy" />
          <p>Image of Messi - <a href="https://commons.wikimedia.org/wiki/File:Lionel_Messi_Argentina_v_Egypt_7_July_2026-178.jpg">Bryan Berlin</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons</p>
        </div>
        <Footer />
      </div>
    </>
  )

}

export default Attribution