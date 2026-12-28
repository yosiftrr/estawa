import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'motion/react'

gsap.registerPlugin(ScrollTrigger)

const STAGES = [
  { num: '٠١', name: 'كِيمري', week: '٣٠', texture: 'قاسي، أخضر، حموضة خفيفة', sweet: '٢ / ٥', pair: 'يُنتظر، لا يُؤكل بعد', img: 'media/cluster-on-tree.jpg', note: 'الحبة ما تزال تتكوّن على الشمروخ. نسجّلها في البطاقة ونتركها تُكمل نضجها.' },
  { num: '٠٢', name: 'خِلال', week: '٣١', texture: 'مقرمش، أصفر، حلاوة نظيفة', sweet: '٣ / ٥', pair: 'قهوة عربية خفيفة', img: 'media/stage-khalal-yellow.jpg', note: 'أصفر ومقرمش، حلاوته صافية لا تلتصق. لمن يحب التمر طازجًا.' },
  { num: '٠٣', name: 'رُطَب', week: '٣٢', texture: 'طري، شفاف، يذوب', sweet: '٥ / ٥', pair: 'يُقدَّم باردًا، لوحده', img: 'media/stage-rutab-pile.jpg', note: 'لحظة الذروة. طريٌّ شفاف يذوب، وعمره قصير، لذا يُقطف عند الطلب.' },
  { num: '٠٤', name: 'تَمر', week: '٣٣', texture: 'كثيف، كراميل، يدوم', sweet: '٤ / ٥', pair: 'قهوة مرة، أو حشو', img: 'media/macro-dark-dates.jpg', note: 'اكتمل النضج وجفّت الحبة على كراميلها. هذا ما يدوم ويسافر.' },
]

export default function App() {
  const [stage, setStage] = useState(2)
  const [order, setOrder] = useState({ name: '', box: 'علبة الرطب', qty: 1, city: '', phone: '' })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const trackRef = useRef(null)
  const pickFromTrack = (e) => {
    const r = trackRef.current.getBoundingClientRect()
    const ratio = 1 - (e.clientX - r.left) / r.width
    setStage(Math.max(0, Math.min(3, Math.round(ratio * 3))))
  }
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
          <a href="#how">طريقتنا</a>
          <a href="#stages">المراحل</a>
          <a href="#products">العلب</a>
          <a href="#faq">أسئلة</a>
          <a className="nav-cta" href="#order">اطلب الآن</a>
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
          <p className="hero-sub">تمرٌ خليجي يُقطف على مرحلة نضجه: خلالٌ مقرمش، أو رُطبٌ يذوب، أو تمرٌ كثيف. اختر لحظتك، ونقطفها لك ونوصلها ببطاقة حصادها.</p>
          <div className="hero-actions">
            <a className="hero-cta solid" href="#products">تصفّح العلب واطلب</a>
            <a className="hero-cta" href="#stages">اكتشف المراحل</a>
          </div>
        </div>
        <p className="hero-foot">كيمري ٠١ — خلال ٠٢ — رطب ٠٣ — تمر ٠٤</p>
      </section>

      <div className="trust">
        <span>قطاف على الطلب</span><span>توصيل مبرد للرطب</span><span>الدفع عند الاستلام</span><span>بطاقة حصاد مع كل علبة</span>
      </div>

      <section className="how" id="how">
        <div className="how-head reveal">
          <p className="kicker">طريقتنا</p>
          <h2>ثلاث خطوات، ويصلك تمرّك في لحظته</h2>
        </div>
        <div className="how-grid">
          <article className="how-card reveal"><span>١</span><h3>اختر المرحلة</h3><p>خلال مقرمش، رطب طري بيذوب، أو تمر كثيف يعيش معاك. لكل مرحلة طعمها وملمسها المختلف.</p></article>
          <article className="how-card reveal"><span>٢</span><h3>نقطف عند طلبك</h3><p>لا نبيع من المخزن. نمشي البستان كل أسبوع، ونقطف الشمروخ حين يبلغ المرحلة التي اخترتها.</p></article>
          <article className="how-card reveal"><span>٣</span><h3>تصلك ببطاقتها</h3><p>مع كل علبة بطاقة حصاد: المرحلة والصنف والمنطقة وأسبوع القطاف، وكيف تُقدَّم مع القهوة.</p></article>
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
          <div className="ripeness-track" ref={trackRef}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pickFromTrack(e) }}
            onPointerMove={(e) => { if (e.buttons) pickFromTrack(e) }}>
            <div className="track-line" />
            <motion.div className="track-fill" animate={{ width: `${(stage / 3) * 100}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 18 }} />
            {STAGES.map((st, i) => (
              <button key={st.num} className={'track-node' + (i === stage ? ' active' : '') + (i < stage ? ' done' : '')}
                style={{ insetInlineStart: `${(i / 3) * 100}%` }} onClick={() => setStage(i)} aria-label={st.name}>
                <span className="node-dot" />
                <span className="node-label">{st.name}</span>
              </button>
            ))}
            <motion.div className="track-seal" animate={{ insetInlineStart: `${(stage / 3) * 100}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 16 }}>اِ</motion.div>
          </div>
          <p className="track-hint">اسحب الختم على خط النضج، أو اضغط أي مرحلة</p>
        </div>
      </section>

      <section className="split" id="grove">
        <div className="split-photo parallax reveal"><img src="media/grove-al-ain-pathway.jpg" alt="ممر في بستان نخيل" /></div>
        <div className="split-text reveal">
          <p className="kicker">البستان</p>
          <h2>من ممرات النخيل،<br />لا من المخزن.</h2>
          <p>نمضي في البستان أسبوعًا بعد أسبوع، وكل شمروخ يُدرك في لحظته. ما كان كيمري ينتظر، وما بلغ الرطب يُقطف في يومه.</p>
        </div>
      </section>


      <section className="split reverse" id="serving">
        <div className="split-photo parallax reveal"><img src="media/dallah-dates-serving.jpg" alt="دلة قهوة وتمر" /></div>
        <div className="split-text reveal">
          <p className="kicker">الضيافة</p>
          <h2>القهوة تنتظر<br />التمر المناسب.</h2>
          <p>الخلال المقرمش مع قهوة خفيفة، والتمر الكثيف مع قهوة مرة، والرطب وحده باردًا. والبطاقة تخبرك كيف تقدّمها.</p>
        </div>
      </section>

      <section className="shadow-band">
        <video autoPlay muted loop playsInline src="media/section-wall-shadow.mp4" />
        <div className="shadow-shade" />
        <div className="shadow-inner reveal">
          <p className="kicker light">ظلّ النخلة</p>
          <blockquote>«كل حبة في وقتها»</blockquote>
          <p>كما يتحرك ظل السعف على الجدار، تتحرك الحبة من مرحلة إلى مرحلة. نحن فقط نلتقطها في اللحظة المناسبة لك.</p>
          <a className="hero-cta solid" href="#products">اختر علبتك الآن</a>
        </div>
      </section>

      <section className="products" id="products">
        <div className="how-head reveal">
          <p className="kicker">العلب</p>
          <h2>اختر علبتك</h2>
          <p className="lead">كل علبة ٥٠٠ غرام، ببطاقة حصاد وختم المرحلة. الدفع عند الاستلام أو بالبطاقة.</p>
        </div>
        <div className="product-grid">
          <article className="product reveal">
            <img src="media/stage-khalal-yellow.jpg" alt="خلال أصفر" />
            <div><p className="p-num">٠٢ — خِلال</p><h3>علبة الخلال</h3><p>مقرمش وأصفر، حلاوته صافية. لمن يحب التمر طازجًا مع قهوة خفيفة.</p><p className="price">٨٩ ر.س</p><a href="#order">اطلب الخلال</a></div>
          </article>
          <article className="product featured reveal">
            <img src="media/stage-rutab-pile.jpg" alt="رطب طري" />
            <div><p className="p-num">٠٣ — رُطَب · الأكثر طلبًا</p><h3>علبة الرطب</h3><p>طريٌّ شفاف يذوب. يُقطف عند الطلب ويُوصَل مبرّدًا، ويُؤكل في أيامه الأولى.</p><p className="price">١١٩ ر.س</p><a href="#order">اطلب الرطب</a></div>
          </article>
          <article className="product reveal">
            <img src="media/macro-dark-dates.jpg" alt="تمر غامق" />
            <div><p className="p-num">٠٤ — تَمر</p><h3>علبة التمر</h3><p>كثيفٌ كراميلي يدوم معك. للقهوة المرة والحشو والضيافة اليومية.</p><p className="price">٧٩ ر.س</p><a href="#order">اطلب التمر</a></div>
          </article>
          <article className="product reveal">
            <img src="media/market-woven-baskets.jpg" alt="سلال تمر" />
            <div><p className="p-num">٠١–٠٤ — المجموعة</p><h3>علبة المراحل الأربع</h3><p>أربع علب صغيرة، لكل مرحلة بطاقتها. أجمل هدية لمن يحب أن يكتشف الفرق بنفسه.</p><p className="price">٢٤٩ ر.س</p><a href="#order">اطلب المجموعة</a></div>
          </article>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="how-head reveal"><p className="kicker">أسئلة شائعة</p><h2>قبل أن تطلب</h2></div>
        <div className="faq-list reveal">
          {[
            ['ما الفرق بين الخلال والرطب والتمر؟','هي مراحل نضج الحبة نفسها: الخلال أصفر ومقرمش، والرطب طريٌّ يذوب وحلاوته أعلى، والتمر جفّ فصار كثيفًا يدوم أطول.'],
            ['كم يدوم الرطب؟','عمر الرطب قصير، لذا نقطفه عند الطلب ونوصله مبرّدًا. احفظه في الثلاجة وكُله في أيامه الأولى.'],
            ['كيف التوصيل والدفع؟','نوصل إلى باب منزلك، والدفع عند الاستلام أو بالبطاقة. وعلبة الرطب تُوصَل مبرّدة.'],
            ['هل تصلح علبة المراحل للإهداء؟','نعم، صُنعت للإهداء أصلًا: أربع مراحل، لكلٍّ منها بطاقة حصادها وختمها.'],
          ].map(([q,a],i)=>(
            <div className={'faq-item'+(openFaq===i?' open':'')} key={q}>
              <button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i}>
                <span>{q}</span><i>{openFaq===i?'−':'+'}</i>
              </button>
              <AnimatePresence initial={false}>
                {openFaq===i && (
                  <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}
                    transition={{duration:0.45,ease:[0.22,1,0.36,1]}} style={{overflow:'hidden'}}>
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <section className="order reveal" id="order">
        <img src="media/seal.png" alt="" />
        <h2>جاهز لاختيار لحظتك؟</h2>
        <p>املأ الطلب وسنؤكده معك قبل القطاف. الدفع عند الاستلام أو بالبطاقة.</p>
        {sent ? (
          <div className="order-done">
            <h3>وصلنا طلبك يا {order.name || 'صديقنا'}</h3>
            <p>{order.box} × {order.qty} — سنتصل بك على {order.phone} للتأكيد قبل القطاف.</p>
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
            <button className="order-cta" type="submit">تأكيد الطلب</button>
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
