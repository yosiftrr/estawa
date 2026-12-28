import { useEffect, useState } from 'react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > window.innerHeight * 0.72)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={isScrolled ? 'nav scrolled' : 'nav'}>
      <a className="brand" href="#top">
        <img src="media/seal.png" alt="" />
        <span>اِستوى</span>
        <small>ISTAWA</small>
      </a>
      <nav>
        <a href="#how">طريقتنا</a>
        <a href="#stages">المراحل</a>
        <a href="#products">العلب</a>
        <a href="#faq">أسئلة</a>
        <a className="nav-cta" href="#order">اطلب الآن</a>
      </nav>
    </header>
  )
}
