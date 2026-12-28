import { useState } from 'react'

const boxes = [
  { name: 'علبة الخلال', price: 89, stage: '٠٢', note: 'مقرمش وأصفر' },
  { name: 'علبة الرطب', price: 119, stage: '٠٣', note: 'طري ويذوب' },
  { name: 'علبة التمر', price: 79, stage: '٠٤', note: 'كثيف ويدوم' },
  { name: 'علبة المراحل الأربع', price: 249, stage: '٠١–٠٤', note: 'رحلة الحبة كاملة' },
]

export default function OrderForm() {
  const [order, setOrder] = useState({ name: '', box: boxes[1].name, quantity: 1, city: '', phone: '' })
  const [isSent, setIsSent] = useState(false)

  const chosenBox = boxes.find((box) => box.name === order.box)
  const total = chosenBox.price * Number(order.quantity || 1)

  const update = (field) => (event) => {
    setOrder((previous) => ({ ...previous, [field]: event.target.value }))
  }

  const changeQuantity = (step) => {
    setOrder((previous) => ({
      ...previous,
      quantity: Math.max(1, Math.min(20, Number(previous.quantity) + step)),
    }))
  }

  return (
    <section className="order reveal" id="order">
      <div className="order-layout">
        <div className="order-intro">
          <img src="media/seal.png" alt="" />
          <p className="kicker">الطلب</p>
          <h2>جاهز لاختيار لحظتك؟</h2>
          <p>
            املأ الطلب وسنؤكده معك قبل القطاف، لأن تمرّك لا يُقطف إلا بعد أن تختاره.
            الدفع عند الاستلام أو بالبطاقة، وعلبة الرطب تصلك مبرّدة.
          </p>
          <ul>
            <li>قطاف عند الطلب، لا بيع من المخزن</li>
            <li>بطاقة حصاد وختم مرحلة مع كل علبة</li>
            <li>توصيل إلى باب منزلك</li>
          </ul>
        </div>

        {isSent ? (
          <div className="order-card order-done">
            <img src="media/seal.png" alt="" />
            <h3>وصلنا طلبك يا {order.name || 'صديقنا'}</h3>
            <p>
              {order.box} × {order.quantity} — سنتصل بك على {order.phone} للتأكيد قبل القطاف.
            </p>
            <button onClick={() => setIsSent(false)}>طلب جديد</button>
          </div>
        ) : (
          <form
            className="order-card"
            onSubmit={(event) => {
              event.preventDefault()
              setIsSent(true)
            }}
          >
            <label className="field wide">
              <span>الاسم</span>
              <input required value={order.name} onChange={update('name')} placeholder="اسمك الكريم" />
            </label>

            <fieldset className="field wide">
              <legend>اختر علبتك</legend>
              <div className="box-options">
                {boxes.map((box) => (
                  <button
                    type="button"
                    key={box.name}
                    className={order.box === box.name ? 'box-option on' : 'box-option'}
                    onClick={() => setOrder((previous) => ({ ...previous, box: box.name }))}
                  >
                    <span className="ticket-stage">{box.stage}</span>
                    <span className="ticket-body">
                      <span className="ticket-name">{box.name}</span>
                      <small>{box.note}</small>
                    </span>
                    <strong>{box.price} ر.س</strong>
                    {order.box === box.name && <span className="ticket-stamp">اِ</span>}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <span>الكمية</span>
              <div className="quantity">
                <button type="button" onClick={() => changeQuantity(-1)} aria-label="إنقاص">−</button>
                <input type="number" min="1" max="20" value={order.quantity} onChange={update('quantity')} />
                <button type="button" onClick={() => changeQuantity(1)} aria-label="زيادة">+</button>
              </div>
            </div>

            <label className="field">
              <span>المدينة</span>
              <input required value={order.city} onChange={update('city')} placeholder="الرياض، جدة، الدمام…" />
            </label>

            <label className="field wide">
              <span>رقم الجوال</span>
              <input required inputMode="tel" value={order.phone} onChange={update('phone')} placeholder="05xxxxxxxx" />
            </label>

            <div className="order-total wide">
              <span>الإجمالي عند الاستلام</span>
              <strong>{total} ر.س</strong>
            </div>

            <button className="order-cta wide" type="submit">تأكيد الطلب</button>
          </form>
        )}
      </div>
    </section>
  )
}
