/** Animation state for 2D opening scene */
export const openingAnim = {
  t: 0,
  shake: 0,
  packShakeX: 0,
  packShakeY: 0,
  packShakeRot: 0,
  packScale: 1,
  packTranslateYvh: 0,
  packOpacity: 1,
  packVisible: true,
  packInFront: true,
  cardTranslateYvh: 40,
  cardRotateY: 0,
  cardOpacity: 1,
  cardVisible: false,
  cardInFront: false,
}

export function resetOpeningAnim() {
  Object.assign(openingAnim, {
    t: 0,
    shake: 0,
    packShakeX: 0,
    packShakeY: 0,
    packShakeRot: 0,
    packScale: 1,
    packTranslateYvh: 0,
    packOpacity: 1,
    packVisible: true,
    packInFront: true,
    cardTranslateYvh: 40,
    cardRotateY: 0,
    cardOpacity: 1,
    cardVisible: false,
    cardInFront: false,
  })
}

export function segmentT(t: number, start: number, end: number): number {
  if (t <= start) return 0
  if (t >= end) return 1
  const x = (t - start) / (end - start)
  return x * x * (3 - 2 * x)
}
