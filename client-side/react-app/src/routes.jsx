import HomePage from "./components/pages/HomePage"
import PeaceOfMind from "./components/pages/PeaceOfMind"
import Joy from "./components/pages/Joy"
import Attribution from "./components/pages/Attribution"

const routes = [
  {
    path: "/",
    Component: HomePage
  },
  {
    path: "/Peace",
    Component: PeaceOfMind
  },
  {
    path: "/Joy",
    Component: Joy
  },
  {
    path: "/Attributions",
    Component: Attribution
  }

]

export default routes