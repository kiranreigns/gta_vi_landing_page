import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <div className="text-pink-500">GTA landing page</div>
  )
}

export default App