export default function Header() {
  return (
    <header className="nav">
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
