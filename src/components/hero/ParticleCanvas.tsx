import { useParticleSystem } from '../../hooks/useParticleSystem'

export default function ParticleCanvas() {
  const canvasRef = useParticleSystem()

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full"
    />
  )
}
