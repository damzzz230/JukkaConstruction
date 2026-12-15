/**
 * FinalCta.jsx
 * Closing call to action over a darkened photo of a new build: quote button
 * and a WhatsApp link (demo only for now).
 * Used in: App.jsx
 */
import { demoToasts } from '../../data/site';
import { Container } from '../ui/Primitives';
import { DemoLink, QuoteButton } from '../ui/Actions';

/**
 * @returns {JSX.Element}
 */
export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-[clamp(96px,14vw,180px)] text-white">
      <img
        src="/img/hero-4.webp"
        alt=""
        loading="lazy"
        width="1200"
        height="800"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="final-shade" />
      <Container className="rv relative z-[1]">
        <h2 className="max-w-[16ch]">Ready to build something you&apos;ll love coming home to?</h2>
        <p className="mt-4 max-w-[48ch] text-[17px] text-final-text">
          Quotes are obligation free. Send us your plans, or we&apos;ll measure on site if you don&apos;t have any yet.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteButton>Get my free quote</QuoteButton>
          <DemoLink message={demoToasts.whatsapp} className="btn btn-line">
            WhatsApp us
          </DemoLink>
        </div>
      </Container>
    </section>
  );
}
