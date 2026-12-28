export default function Hero() {
  const isPhone = typeof window !== 'undefined'
    && (window.matchMedia('(max-width: 1024px)').matches || (window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(max-width: 1366px)').matches))
  return (
    <section className="hero" id="top">
      <video className="hero-video" autoPlay muted loop playsInline
        preload="auto" poster="media/hero-desktop-poster.jpg"
        src={isPhone ? 'media/hero-mobile-web.mp4' : 'media/hero-desktop-web.mp4'} />
      <div className="hero-shade" />
      <div className="hero-inner">
        <p className="hero-kicker">تمر خليجي · يُقطف حسب مرحلة النضج</p>
        <h1 className="hero-word">اِستوى</h1>
        <p className="hero-latin">ISTAWA</p>
        <p className="hero-tag">كل حبة في وقتها</p>
        <p className="hero-sub">
          تمرٌ خليجي يُقطف على مرحلة نضجه: خلالٌ مقرمش، أو رُطبٌ يذوب، أو تمرٌ كثيف.
          اختر لحظتك، ونقطفها لك ونوصلها ببطاقة حصادها.
        </p>
        <div className="hero-actions">
          <a className="hero-cta solid" href="#products">تصفّح العلب واطلب</a>
          <a className="hero-cta" href="#stages">اكتشف المراحل</a>
        </div>
      </div>
      <p className="hero-foot">كيمري ٠١ — خلال ٠٢ — رطب ٠٣ — تمر ٠٤</p>
    </section>
  )
}
