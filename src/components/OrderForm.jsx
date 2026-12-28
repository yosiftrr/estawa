import { useState } from 'react'

const boxOptions = [
  'علبة الخلال — ٨٩ ر.س',
  'علبة الرطب — ١١٩ ر.س',
  'علبة التمر — ٧٩ ر.س',
  'علبة المراحل الأربع — ٢٤٩ ر.س',
]

export default function OrderForm() {
  const [order, setOrder] = useState({
    name: '',
    box: boxOptions[1],
    quantity: 1,
    city: '',
    phone: '',
  })
  const [isSent, setIsSent] = useState(false)

  const update = (field) => (event) => {
    setOrder((previous) => ({ ...previous, [field]: event.target.value }))
  }

  return (
    <section className="order reveal" id="order">
      <img src="media/seal.png" alt="" />
      <h2>جاهز لاختيار لحظتك؟</h2>
      <p>املأ الطلب وسنؤكده معك قبل القطاف. الدفع عند الاستلام أو بالبطاقة.</p>

      {isSent ? (
        <div className="order-done">
          <h3>وصلنا طلبك يا {order.name || 'صديقنا'}</h3>
          <p>
            {order.box} × {order.quantity} — سنتصل بك على {order.phone} للتأكيد قبل القطاف.
          </p>
          <button onClick={() => setIsSent(false)}>طلب جديد</button>
        </div>
      ) : (
        <form
          className="order-form"
          onSubmit={(event) => {
            event.preventDefault()
            setIsSent(true)
          }}
        >
          <label>
            الاسم
            <input required value={order.name} onChange={update('name')} placeholder="اسمك" />
          </label>
          <label>
            العلبة
            <select value={order.box} onChange={update('box')}>
              {boxOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            الكمية
            <input type="number" min="1" max="20" value={order.quantity} onChange={update('quantity')} />
          </label>
          <label>
            المدينة
            <input required value={order.city} onChange={update('city')} placeholder="الرياض، جدة، الدمام…" />
          </label>
          <label>
            رقم الجوال
            <input required inputMode="tel" value={order.phone} onChange={update('phone')} placeholder="05xxxxxxxx" />
          </label>
          <button className="order-cta" type="submit">تأكيد الطلب</button>
        </form>
      )}
    </section>
  )
}
