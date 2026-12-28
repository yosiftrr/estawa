import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { stages } from '../data.js'

function RipenessTrack({ stage, onPick }) {
  const trackRef = useRef(null)

  const pickFromPointer = (event) => {
    const bounds = trackRef.current.getBoundingClientRect()
    const ratio = 1 - (event.clientX - bounds.left) / bounds.width
    onPick(Math.max(0, Math.min(3, Math.round(ratio * 3))))
  }

  return (
    <>
      <div
        className="ripeness-track"
        ref={trackRef}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          pickFromPointer(event)
        }}
        onPointerMove={(event) => {
          if (event.buttons) pickFromPointer(event)
        }}
      >
        <div className="track-line" />
        <motion.div
          className="track-fill"
          animate={{ width: `${(stage / 3) * 100}%` }}
          transition={{ type: 'spring', stiffness: 90, damping: 18 }}
        />
        {stages.map((item, index) => (
          <button
            key={item.number}
            className={
              'track-node' +
              (index === stage ? ' active' : '') +
              (index < stage ? ' done' : '')
            }
            style={{ insetInlineStart: `${(index / 3) * 100}%` }}
            onClick={() => onPick(index)}
            aria-label={item.name}
          >
            <span className="node-dot" />
            <span className="node-label">{item.name}</span>
          </button>
        ))}
        <motion.div
          className="track-seal"
          animate={{ insetInlineStart: `${(stage / 3) * 100}%` }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
        >
          اِ
        </motion.div>
      </div>
      <p className="track-hint">اسحب الختم على خط النضج، أو اضغط أي مرحلة</p>
    </>
  )
}

export default function Stages() {
  const [stage, setStage] = useState(2)
  const current = stages[stage]

  const rows = [
    ['المرحلة', `${current.number} — ${current.name}`],
    ['الصنف', 'خلاص'],
    ['المنطقة', 'الأحساء'],
    ['أسبوع القطاف', current.harvestWeek],
    ['الملمس', current.texture],
    ['الحلاوة', current.sweetness],
    ['يُقدَّم مع', current.pairing],
  ]

  return (
    <section className="stages" id="stages">
      <div className="stage-photo parallax">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.image}
            src={current.image}
            alt={current.name}
            decoding="async"
            loading={typeof window !== 'undefined' && (window.matchMedia('(max-width: 1024px)').matches || (window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(max-width: 1366px)').matches)) ? 'lazy' : undefined}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
      </div>

      <div className="stage-card reveal">
        <div className="card-frame">
          <p className="card-brand">اِستوى</p>
          <p className="card-latin">ISTAWA</p>
          <div className="card-rule" />
          <AnimatePresence mode="wait">
            <motion.dl
              key={current.number}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </motion.dl>
          </AnimatePresence>
          <p className="card-note">{current.note}</p>
        </div>


        <RipenessTrack stage={stage} onPick={setStage} />

        <div className="stage-picker" role="tablist" aria-label="مراحل النضج">
          {stages.map((item, index) => (
            <button
              key={item.number}
              role="tab"
              aria-selected={index === stage}
              className={index === stage ? 'on' : ''}
              onClick={() => setStage(index)}
            >
              <span>{item.number}</span>
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
