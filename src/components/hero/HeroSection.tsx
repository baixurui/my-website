import ParticleCanvas from './ParticleCanvas'
import HeroContent from './HeroContent'

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen min-h-dvh overflow-hidden bg-[rgb(var(--particle-bg))]">
      <ParticleCanvas />

      {/* CSS gradient overlay for depth */}
      <div className="vignette absolute inset-0 z-10" />

      <div className="relative z-20 flex min-h-screen min-h-dvh flex-col items-center justify-center">
        <HeroContent />
      </div>
    </section>
  )
}
