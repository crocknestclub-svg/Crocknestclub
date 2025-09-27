import { MarqueeAnimation } from '@/components/ui/marquee-effect'

function MarqueeEffectDoubleExample() {
  return (
    <div className="flex flex-col gap-4">
      <MarqueeAnimation
        direction="left"
        baseVelocity={-3}
        className="bg-black text-white py-4 mb-2 mt-8"
      >
  CROCKNESTCLUB PRINTED T-SHIRTS
      </MarqueeAnimation>
      <MarqueeAnimation
        direction="right"
        baseVelocity={-3}
        className="bg-purple-500 text-white py-4 mb-8"
      >
  CROCKNESTCLUB PRINTED T-SHIRTS
      </MarqueeAnimation>
    </div>
  )
}

export { MarqueeEffectDoubleExample }
