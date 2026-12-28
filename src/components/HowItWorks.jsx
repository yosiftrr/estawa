const steps = [
  {
    number: '١',
    title: 'اختر المرحلة',
    text: 'خلال مقرمش، أو رطب طري يذوب، أو تمر كثيف يدوم معك. لكل مرحلة طعمها وملمسها المختلف.',
  },
  {
    number: '٢',
    title: 'نقطف عند طلبك',
    text: 'لا نبيع من المخزن. نمشي البستان كل أسبوع، ونقطف الشمروخ حين يبلغ المرحلة التي اخترتها.',
  },
  {
    number: '٣',
    title: 'تصلك ببطاقتها',
    text: 'مع كل علبة بطاقة حصاد: المرحلة والصنف والمنطقة وأسبوع القطاف، وكيف تُقدَّم مع القهوة.',
  },
]

export default function HowItWorks() {
  return (
    <>
      <div className="trust">
        <span>قطاف على الطلب</span>
        <span>توصيل مبرد للرطب</span>
        <span>الدفع عند الاستلام</span>
        <span>بطاقة حصاد مع كل علبة</span>
      </div>

      <section className="how" id="how">
        <div className="how-head reveal">
          <p className="kicker">طريقتنا</p>
          <h2>ثلاث خطوات، ويصلك تمرّك في لحظته</h2>
        </div>
        <div className="how-grid">
          {steps.map((step) => (
            <article className="how-card reveal" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
