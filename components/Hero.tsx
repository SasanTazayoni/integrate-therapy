import Image from 'next/image'
import LinkButton from './LinkButton'

export default function Hero() {
  return (
    <section className="hero__container">
      <Image
        src="/images/herobglarge.webp"
        alt=""
        fill
        preload
        style={{ objectFit: 'cover' }}
        sizes="100vw"
      />
      <header className="block__header hero__nameplate">
        <div className="hero__text-overlay">
          <h1 className="hero__heading">Integrate Therapy</h1>
          <p className="hero__tagline">Simon Burgess (MBACP)</p>

          <div className="grid grid--1x2 container__buttons">
            <LinkButton href="/about">About</LinkButton>
            <LinkButton href="/contact">Contact</LinkButton>
          </div>
        </div>
      </header>
    </section>
  )
}
