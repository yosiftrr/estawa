import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'motion/react'

gsap.registerPlugin(ScrollTrigger)

const STAGES = [
  { num: '٠١', name: 'كِيمري', week: '٣٠', texture: 'قاسي، أخضر، حموضة خفيفة', sweet: '٢ / ٥', pair: 'يُنتظر، لا يُؤكل بعد', img: 'media/cluster-on-tree.jpg', note: 'الحبة لسه بتتكوّن على الشمروخ. بنسجلها في البطاقة ونسيبها تكمل.' },
  { num: '٠٢', name: 'خِلال', week: '٣١', texture: 'مقرمش، أصفر، حلاوة نظيفة', sweet: '٣ / ٥', pair: 'قهوة عربية خفيفة', img: 'media/stage-khalal-yellow.jpg', note: 'أصفر ومقرمش، حلاوته نضيفة من غير ما يلزق. للي بيحب التمر فريش.' },
  { num: '٠٣', name: 'رُطَب', week: '٣٢', texture: 'طري، شفاف، يذوب', sweet: '٥ / ٥', pair: 'يُقدَّم باردًا، لوحده', img: 'media/stage-rutab-pile.jpg', note: 'لحظة الذروة. طري وشفاف وبيذوب، وعمره قصير فبيتقطف على الطلب.' },
  { num: '٠٤', name: 'تَمر', week: '٣٣', texture: 'كثيف، كراميل، يدوم', sweet: '٤ / ٥', pair: 'قهوة مرة، أو حشو', img: 'media/macro-dark-dates.jpg', note: 'اكتمل النضج وجفّت الحبة على كراميلها. ده اللي بيعيش ويسافر.' },
]

export default function App() {
  const [stage, setStage] = useState(2)
  const [order, setOrder] = useState({ name: '', box: 'علبة الرطب', qty: 1, city: '', phone: '' })
  const [sent, setSent] = useState(false)
  const root = useRef(null)
  const s = STAGES[stage]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-kicker', { y: 24, opacity: 0, duration: 0.9, delay: 0.2 })
        .from('.hero-word', { y: 60, opacity: 0, duration: 1.2 }, '-=0.55')
        .from('.hero-latin', { opacity: 0, letterSpacing: '0.9em', duration: 1.1 }, '-=0.7')
        .from('.hero-tag', { y: 20, opacity: 0, duration: 0.9 }, '-=0.7')
        .from('.hero-cta', { y: 16, opacity: 0, duration: 0.8 }, '-=0.6')
      gsap.to('.hero-video', {
        scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 44, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        })
      })
      gsap.utils.toArray('.parallax img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: img.closest('.parallax'), start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      <header className="nav">
        <a className="brand" href="#top">
          <img src="media/seal.png" alt="" />
          <span>اِستوى</span>
          <small>ISTAWA</small>
        </a>
        <nav>
          <a href="#how">إزاي بنشتغل</a>
          <a href="#stages">المراحل</a>
          <a href="#products">العلب</a>
          <a href="#faq">أسئلة</a>
          <a className="nav-cta" href="#order">اطلب دلوقتي</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <video className="hero-video desktop" autoPlay muted loop playsInline poster="media/hero-desktop-poster.jpg" src="media/hero-desktop-web.mp4" />
        <video className="hero-video mobile" autoPlay muted loop playsInline poster="media/hero-desktop-poster.jpg" src="media/hero-mobile-web.mp4" />
        <div className="hero-shade" />
        <div className="hero-inner">
          <p className="hero-kicker">تمر خليجي · يُقطف حسب مرحلة النضج</p>
          <h1 className="hero-word">اِستوى</h1>
          <p className="hero-latin">ISTAWA</p>
          <p className="hero-tag">كل حبة في وقتها</p>
          <p className="hero-sub">بنبيع تمر خليجي حسب مرحلة نضجه: خلال مقرمش، رطب بيذوب، أو تمر كثيف. إنت تختار اللحظة، وإحنا نقطف عليها ونوصّلها ببطاقة حصادها.</p>
          <div className="hero-actions">
            <a className="hero-cta solid" href="#products">شوف العلب واطلب</a>
            <a className="hero-cta" href="#stages">جرّب المراحل</a>
          </div>
        </div>
        <p className="hero-foot">كيمري ٠١ — خلال ٠٢ — رطب ٠٣ — تمر ٠٤</p>
      </section>

      <div className="trust">
        <span>قطاف على الطلب</span><span>توصيل مبرد للرطب</span><span>الدفع عند الاستلام</span><span>بطاقة حصاد مع كل علبة</span>
      </div>

      <section className="how" id="how">
        <div className="how-head reveal">
          <p className="kicker">إزاي بنشتغل</p>
          <h2>ثلاث خطوات، وتمرّك يوصلك في لحظته</h2>
        </div>
        <div className="how-grid">
          <article className="how-card reveal"><span>١</span><h3>اختار المرحلة</h3><p>خلال مقرمش، رطب طري بيذوب، أو تمر كثيف يعيش معاك. كل مرحلة ليها طعم وملمس مختلف.</p></article>
          <article className="how-card reveal"><span>٢</span><h3>نقطف على طلبك</h3><p>مش بنخزّن ونبيع من المخزن. بنمشي البستان كل أسبوع ونقطف الشمروخ لما يوصل للمرحلة اللي اخترتها.</p></article>
          <article className="how-card reveal"><span>٣</span><h3>توصلك ببطاقتها</h3><p>كل علبة معاها بطاقة حصاد: المرحلة والصنف والمنطقة وأسبوع القطاف، وإزاي تقدّمها مع القهوة.</p></article>
        </div>
      </section>

      <section className="stages" id="stages">
        <div className="stage-photo parallax">
          <AnimatePresence mode="wait">
            <motion.img key={s.img} src={s.img} alt={s.name}
              initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
          </AnimatePresence>
        </div>
        <div className="stage-card reveal">
          <div className="card-frame">
            <img className="card-seal" src="media/seal.png" alt="" />
            <p className="card-brand">اِستوى</p>
            <p className="card-latin">ISTAWA</p>
            <div className="card-rule" />
            <AnimatePresence mode="wait">
              <motion.dl key={s.num}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}>
                <div><dt>المرحلة</dt><dd>{s.num} — {s.name}</dd></div>
                <div><dt>الصنف</dt><dd>خلاص</dd></div>
                <div><dt>المنطقة</dt><dd>الأحساء</dd></div>
                <div><dt>أسبوع القطاف</dt><dd>{s.week}</dd></div>
                <div><dt>الملمس</dt><dd>{s.texture}</dd></div>
                <div><dt>الحلاوة</dt><dd>{s.sweet}</dd></div>
                <div><dt>يُقدَّم مع</dt><dd>{s.pair}</dd></div>
              </motion.dl>
            </AnimatePresence>
            <p className="card-note">{s.note}</p>
          </div>
          <div className="stage-picker" role="tablist" aria-label="مراحل النضج">
            {STAGES.map((st, i) => (
              <button key={st.num} role="tab" aria-selected={i === stage}
                className={i === stage ? 'on' : ''} onClick={() => setStage(i)}>
                <span>{st.num}</span>{st.name}
              </button>
            ))}
          </div>
          <input className="stage-range" type="range" min="0" max="3" step="1" value={stage}
            aria-label="حرّك لاختيار مرحلة النضج" onChange={(e) => setStage(Number(e.target.value))} />
        </div>
      </section>

      <section className="split" id="grove">
        <div className="split-photo parallax reveal"><img src="media/grove-al-ain-pathway.jpg" alt="ممر في بستان نخيل" /></div>
        <div className="split-text reveal">
          <p className="kicker">البستان</p>
          <h2>من ممرات النخيل،<br />مش من المخزن.</h2>
          <p>بنمشي البستان أسبوع بأسبوع، وكل شمروخ بيتلحق في لحظته. اللي لسه كيمري بيستنى، واللي وصل رطب بيتقطف في نفس اليوم.</p>
        </div>
      </section>


      <section className="split reverse" id="serving">
        <div className="split-photo parallax reveal"><img src="media/dallah-dates-serving.jpg" alt="دلة قهوة وتمر" /></div>
        <div className="split-text reveal">
          <p className="kicker">الضيافة</p>
          <h2>القهوة بتستنى<br />التمر الصح.</h2>
          <p>الخلال المقرمش مع قهوة خفيفة، والتمر الكثيف مع مرة تقيلة، والرطب لوحده بارد. البطاقة بتقولك تقدمها إزاي.</p>
        </div>
      </section>

      <section className="products" id="products">
        <div className="how-head reveal">
          <p className="kicker">العلب</p>
          <h2>اختار علبتك</h2>
          <p className="lead">كل علبة ٥٠٠ جرام، ببطاقة حصاد وختم المرحلة. الدفع عند الاستلام أو بالبطاقة.</p>
        </div>
        <div className="product-grid">
          <article className="product reveal">
            <img src="media/stage-khalal-yellow.jpg" alt="خلال أصفر" />
            <div><p className="p-num">٠٢ — خِلال</p><h3>علبة الخلال</h3><p>مقرمش وأصفر وحلاوته نظيفة. للي بيحب التمر فريش مع قهوة خفيفة.</p><p className="price">٨٩ ر.س</p><a href="#order">اطلب الخلال</a></div>
          </article>
          <article className="product featured reveal">
            <img src="media/stage-rutab-pile.jpg" alt="رطب طري" />
            <div><p className="p-num">٠٣ — رُطَب · الأكثر طلبًا</p><h3>علبة الرطب</h3><p>طري وشفاف وبيذوب. بيتقطف على الطلب ويتوصّل مبرد، ويتاكل في أيامه الأولى.</p><p className="price">١١٩ ر.س</p><a href="#order">اطلب الرطب</a></div>
          </article>
          <article className="product reveal">
            <img src="media/macro-dark-dates.jpg" alt="تمر غامق" />
            <div><p className="p-num">٠٤ — تَمر</p><h3>علبة التمر</h3><p>كثيف وكراميل وبيعيش معاك. للقهوة المرة والحشو والضيافة اليومية.</p><p className="price">٧٩ ر.س</p><a href="#order">اطلب التمر</a></div>
          </article>
          <article className="product reveal">
            <img src="media/market-woven-baskets.jpg" alt="سلال تمر" />
            <div><p className="p-num">٠١–٠٤ — المجموعة</p><h3>علبة المراحل الأربع</h3><p>أربع علب صغيرة، كل مرحلة ببطاقتها. أحلى هدية للي بيحب يكتشف الفرق بنفسه.</p><p className="price">٢٤٩ ر.س</p><a href="#order">اطلب المجموعة</a></div>
          </article>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="how-head reveal"><p className="kicker">أسئلة بتتسأل</p><h2>قبل ما تطلب</h2></div>
        <div className="faq-list reveal">
          <details><summary>إيه الفرق بين الخلال والرطب والتمر؟</summary><p>دي مراحل نضج نفس الحبة: الخلال أصفر ومقرمش، الرطب طري وبيذوب وحلاوته أعلى، والتمر جفّ وبقى كثيف وبيعيش أطول.</p></details>
          <details><summary>الرطب بيعيش قد إيه؟</summary><p>الرطب عمره قصير، فبنقطفه على الطلب ونوصّله مبرد. خزّنه في التلاجة وكُله في أول أيام.</p></details>
          <details><summary>التوصيل والدفع إزاي؟</summary><p>بنوصّل لباب البيت، والدفع عند الاستلام أو بالبطاقة. علبة الرطب بتتوصّل مبردة.</p></details>
          <details><summary>ينفع أهدي علبة المراحل؟</summary><p>أيوه، دي معمولة للإهداء أصلًا: أربع مراحل، كل واحدة ببطاقة حصادها وختمها.</p></details>
        </div>
      </section>

      <section className="order reveal" id="order">
        <img src="media/seal.png" alt="" />
        <h2>جاهز تختار لحظتك؟</h2>
        <p>املأ الطلب وهنأكده معاك قبل القطاف. الدفع عند الاستلام أو بالبطاقة.</p>
        {sent ? (
          <div className="order-done">
            <h3>وصلنا طلبك يا {order.name || 'صديقنا'}</h3>
            <p>{order.box} × {order.qty} — هنكلمك على {order.phone} للتأكيد قبل ما نقطف.</p>
            <button onClick={() => setSent(false)}>طلب جديد</button>
          </div>
        ) : (
          <form className="order-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
            <label>الاسم<input required value={order.name} onChange={(e) => setOrder({ ...order, name: e.target.value })} placeholder="اسمك" /></label>
            <label>العلبة
              <select value={order.box} onChange={(e) => setOrder({ ...order, box: e.target.value })}>
                <option>علبة الخلال — ٨٩ ر.س</option><option>علبة الرطب — ١١٩ ر.س</option>
                <option>علبة التمر — ٧٩ ر.س</option><option>علبة المراحل الأربع — ٢٤٩ ر.س</option>
              </select>
            </label>
            <label>الكمية<input type="number" min="1" max="20" value={order.qty} onChange={(e) => setOrder({ ...order, qty: e.target.value })} /></label>
            <label>المدينة<input required value={order.city} onChange={(e) => setOrder({ ...order, city: e.target.value })} placeholder="الرياض، جدة، الدمام…" /></label>
            <label>رقم الجوال<input required inputMode="tel" value={order.phone} onChange={(e) => setOrder({ ...order, phone: e.target.value })} placeholder="05xxxxxxxx" /></label>
            <button className="order-cta" type="submit">أكّد الطلب</button>
          </form>
        )}
      </section>

      <footer>
        <p className="foot-brand">اِستوى <small>ISTAWA</small></p>
        <p>كل حبة في وقتها — معاينة أولى، البيانات على البطاقات أمثلة توضيحية.</p>
        <p className="credits">الصور والفيديو: Pexels</p>
      </footer>
    </div>
  )
}
