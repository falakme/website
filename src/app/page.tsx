import { AuditArt, AnnouncementPill, BuildArt, OperateArt, RadarArt, VoiceArt, WorkflowArt, WorkforceArt } from '../components/home-art';
import { Achievements, DataNetwork, FaqItems, Pricing, Reviews, Security } from '../components/home-interactive';
import { PixelVisual } from '../components/pixel-visuals';
import { CaseGrid, ContactPanel } from '../components/site-sections';
import { Action, Band, SectionTitle } from '../components/ui';
import { process, services } from '../content/home';
import { contactUrl, showHomeCases, showTestimonials } from '../content/site';

const serviceVisuals = [AuditArt, WorkforceArt, VoiceArt, WorkflowArt];
const processVisuals = [RadarArt, BuildArt, OperateArt];

export default function Home() {
  return (
    <div className="frame framed-content">
      <section className="hero" data-reactive aria-labelledby="hero-title">
        <div className="hero-backdrop">
          <PixelVisual mode="hero" opening />
        </div>
        <div className="hero-content">
          {showHomeCases && <AnnouncementPill />}
          <h1 id="hero-title">We build agents that<br className="hero-break" /> run your business.</h1>
          <p>We design, build, and run your agents<br className="hero-break" /> so your team doesn&apos;t have to.</p>
          <div className="actions">
            <Action href={contactUrl} size="large">Email us</Action>
            <Action href="/#process" variant="dark" size="large">How we work</Action>
          </div>
        </div>
      </section>
      <section id="services">
        <Band pattern="diagonal" />
        <SectionTitle>What we build</SectionTitle>
        <div className="service-grid">
          {services.map(({ name, description, mobileDescription }, index) => {
            const Visual = serviceVisuals[index];
            return <article className="service-card" key={name} data-reveal="up" data-reactive>
              <Visual />
              <p><strong>{name}.</strong> {mobileDescription ? <><span className="service-copy-full">{description}</span><span className="service-copy-short">{mobileDescription}</span></> : description}</p>
            </article>;
          })}
        </div>
      </section>
      <section id="process">
        <Band />
        <SectionTitle>A 3-step process</SectionTitle>
        <div className="process-grid">
          {process.map(({ name, description }, index) => {
            const Visual = processVisuals[index];
            return <article className="process-card" key={name}>
              <Visual />
              <p><strong>{name}.</strong> {description}</p>
            </article>;
          })}
        </div>
      </section>
      {showHomeCases && <section id="achievements"><Band /><Achievements /></section>}
      <section id="security"><Security /></section>
      <section id="pricing"><Band /><Pricing /></section>
      <section id="data"><Band /><DataNetwork /></section>
      {showTestimonials && <section id="reviews"><Reviews /></section>}
      {showHomeCases && <section id="cases"><Band /><CaseGrid home /></section>}
      <section id="faq">
        <Band />
        <div className="faq-panel grid-thirds">
          <h2 className="side-title" data-reveal="left"><span className="faq-heading-full">Questions?<br />Answered.</span><span className="faq-heading-tablet">FAQ</span></h2>
          <FaqItems />
        </div>
        <Band />
      </section>
      <ContactPanel home />
    </div>
  );
}
