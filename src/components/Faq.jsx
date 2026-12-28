import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { questions } from '../data.js'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="faq" id="faq">
      <div className="how-head reveal">
        <p className="kicker">أسئلة شائعة</p>
        <h2>قبل أن تطلب</h2>
      </div>
      <div className="faq-list reveal">
        {questions.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div className={isOpen ? 'faq-item open' : 'faq-item'} key={item.question}>
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <i>{isOpen ? '−' : '+'}</i>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
