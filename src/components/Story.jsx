function Split({ id, reverse, image, imageAlt, kicker, title, text }) {
  return (
    <section className={reverse ? 'split reverse' : 'split'} id={id}>
      <div className="split-photo parallax reveal">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="split-text reveal">
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </section>
  )
}

export default function Story() {
  return (
    <>
      <Split
        id="grove"
        image="media/grove-al-ain-pathway.jpg"
        imageAlt="ممر في بستان نخيل"
        kicker="البستان"
        title={<>من ممرات النخيل،<br />لا من المخزن.</>}
        text="نمضي في البستان أسبوعًا بعد أسبوع، وكل شمروخ يُدرك في لحظته. ما كان كيمري ينتظر، وما بلغ الرطب يُقطف في يومه."
      />
      <Split
        id="serving"
        reverse
        image="media/dallah-dates-serving.jpg"
        imageAlt="دلة قهوة وتمر"
        kicker="الضيافة"
        title={<>القهوة تنتظر<br />التمر المناسب.</>}
        text="الخلال المقرمش مع قهوة خفيفة، والتمر الكثيف مع قهوة مرة، والرطب وحده باردًا. والبطاقة تخبرك كيف تقدّمها."
      />
      <section className="shadow-band">
        <video autoPlay muted loop playsInline src="media/section-wall-shadow.mp4" />
        <div className="shadow-shade" />
        <div className="shadow-inner reveal">
          <p className="kicker light">ظلّ النخلة</p>
          <blockquote>«كل حبة في وقتها»</blockquote>
          <p>
            كما يتحرك ظل السعف على الجدار، تتحرك الحبة من مرحلة إلى مرحلة.
            نحن فقط نلتقطها في اللحظة المناسبة لك.
          </p>
          <a className="hero-cta solid" href="#products">اختر علبتك الآن</a>
        </div>
      </section>
    </>
  )
}
