import { useEffect, useRef } from 'react'
import { openingAnim, resetOpeningAnim, segmentT } from '../store/openingAnim'

const DURATION = 5.2
const SPIN_TURNS = 4.5

const T_SUSPENSE_END = 1.1
const T_PACK_DROP_START = 1.1
const T_PACK_DROP_END = 1.85
/** Card starts ~0.15s before pack is fully gone; pack stays in front */
const CARD_LEAD = 0.15
const T_CARD_RISE_START = T_PACK_DROP_END - CARD_LEAD
const T_CARD_RISE_END = 2.2
const T_SPIN_START = 2.2
const T_SPIN_END = 4.6
const T_HOLD_END = DURATION

const n = (sec: number) => sec / DURATION

type OpeningControllerProps = {
  packId: string
  onComplete: () => void
}

export function OpeningController({ packId, onComplete }: OpeningControllerProps) {
  const startRef = useRef(0)
  const doneRef = useRef(false)

  useEffect(() => {
    startRef.current = performance.now()
    doneRef.current = false
    resetOpeningAnim()

    let raf = 0
    const loop = (now: number) => {
      const time = (now - startRef.current) / 1000
      const t = Math.min(1, time / DURATION)
      openingAnim.t = t

      const suspense = segmentT(t, 0, n(T_SUSPENSE_END))
      const packDrop = segmentT(t, n(T_PACK_DROP_START), n(T_PACK_DROP_END))
      const cardRise = segmentT(t, n(T_CARD_RISE_START), n(T_CARD_RISE_END))
      const spin = segmentT(t, n(T_SPIN_START), n(T_SPIN_END))

      if (time < T_SUSPENSE_END) {
        const ramp = 0.55 + suspense * 0.45
        const s = time
        openingAnim.shake = ramp
        openingAnim.packShakeX =
          ramp *
          (Math.sin(s * 41.3) * 4.2 +
            Math.sin(s * 73.7) * 2.1 +
            Math.sin(s * 118.1) * 1.1 +
            Math.sin(s * 19.7) * 1.6)
        openingAnim.packShakeY =
          ramp *
          (Math.cos(s * 37.9) * 3.4 +
            Math.sin(s * 89.2) * 1.7 +
            Math.cos(s * 127.4) * 0.85 +
            Math.sin(s * 23.3) * 1.2)
        openingAnim.packShakeRot =
          ramp *
          (Math.sin(s * 52.1) * 2.8 +
            Math.cos(s * 94.6) * 1.5 +
            Math.sin(s * 61.8) * 0.9 +
            Math.cos(s * 31.2) * 1.1)
      } else {
        openingAnim.shake = 0
        openingAnim.packShakeX = 0
        openingAnim.packShakeY = 0
        openingAnim.packShakeRot = 0
      }
      openingAnim.packScale = lerp(0.92, 1.05, suspense)

      // —— Pack (front until gone) ——
      if (time < T_PACK_DROP_START) {
        openingAnim.packTranslateYvh = 0
        openingAnim.packOpacity = 1
        openingAnim.packVisible = true
      } else if (time < T_PACK_DROP_END) {
        const dropEase = packDrop * packDrop
        openingAnim.packTranslateYvh = lerp(0, 110, dropEase)
        openingAnim.packOpacity = 1 - segmentT(t, n(1.5), n(T_PACK_DROP_END))
        openingAnim.packVisible = openingAnim.packOpacity > 0.03
      } else {
        openingAnim.packVisible = false
      }

      // —— Card (starts slightly before pack exits; behind pack until pack gone) ——
      if (time < T_CARD_RISE_START) {
        openingAnim.cardVisible = false
      } else if (time < T_SPIN_START) {
        openingAnim.cardVisible = true
        openingAnim.cardRotateY = 0
        const riseEase = 1 - Math.pow(1 - cardRise, 2.2)
        openingAnim.cardTranslateYvh = lerp(32, 0, riseEase)
        openingAnim.cardOpacity = 1
      } else if (time < T_SPIN_END) {
        openingAnim.cardVisible = true
        openingAnim.cardTranslateYvh = 0
        openingAnim.cardOpacity = 1
        const eased = spin * spin * (3 - 2 * spin)
        openingAnim.cardRotateY = eased * 360 * SPIN_TURNS
      } else if (time < T_HOLD_END) {
        openingAnim.cardVisible = true
        openingAnim.cardTranslateYvh = 0
        openingAnim.cardOpacity = 1
        openingAnim.cardRotateY = 0
      }

      openingAnim.packInFront = openingAnim.packVisible
      openingAnim.cardInFront = openingAnim.cardVisible && !openingAnim.packVisible

      if (!doneRef.current && time >= DURATION) {
        doneRef.current = true
        onComplete()
        return
      }

      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [packId, onComplete])

  return null
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
