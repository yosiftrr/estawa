import { useRef } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Stages from './components/Stages.jsx'
import Story from './components/Story.jsx'
import Products from './components/Products.jsx'
import Faq from './components/Faq.jsx'
import OrderForm from './components/OrderForm.jsx'
import Footer from './components/Footer.jsx'
import useSiteAnimations from './hooks/useSiteAnimations.js'

export default function App() {
  const rootRef = useRef(null)
  useSiteAnimations(rootRef)

  return (
    <div ref={rootRef}>
      <Header />
      <Hero />
      <HowItWorks />
      <Stages />
      <Story />
      <Products />
      <Faq />
      <OrderForm />
      <Footer />
    </div>
  )
}
