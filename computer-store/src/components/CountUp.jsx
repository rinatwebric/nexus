import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

export default function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const numRef = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || reduce || !numRef.current) return
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => { if (numRef.current) numRef.current.textContent = Math.round(v) },
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  return <span ref={ref}><span ref={numRef}>{to}</span>{suffix}</span>
}
