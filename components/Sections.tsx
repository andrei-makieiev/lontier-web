import Image from "next/image";
import Link from "next/link";
import { founder, pillars, reasons, steps, nn } from "@/lib/content";
import { site, controller } from "@/lib/site";
import { Frame } from "./Frame";
import { Words } from "./Words";

/* Static sections (server components). Copy lives in lib/content.ts and lib/site.ts. */

export function Hero() {
  return (
    <section id="top">
      <div className="stage">
        {/* Double-line framing from the brand guidelines: outer 2px, inner 1px, Antique Gold. */}
        <div className="cover-frame" aria-hidden="true">
          {["tl", "tr", "bl", "br"].map((c) => (
            <img key={c} className={`fil ${c}`} src="/brand/filigree-corner.png" alt="" width={258} height={258} />
          ))}
        </div>
        <div className="heroLine heroTop" data-reveal="">
          <span className="hl">More than concierge.</span>
          <span className="r" aria-hidden="true" />
          <span className="it">A private office for your lifestyle.</span>
        </div>
        {/* Cover lockup: crown monogram centred above the wordmark, slogan beneath. */}
        <h1 className="heroName">
          <span className="sr-only">
            {`${site.name}: ${site.descriptor} in ${site.place}. ${site.tagline}.`}
          </span>
          <img className="lockup" src="/brand/lontier-stacked.svg" alt="" width={878} height={731} data-reveal="" />
          <span className="tag" data-reveal="" aria-hidden="true">
            {site.tagline}
          </span>
        </h1>
        <div className="heroCta">
          <div className="sub" data-reveal="">
            {site.descriptor}
          </div>
          <div className="slogan script" data-reveal="">
            You need someone who makes things happen.
          </div>
          <div className="actions" data-reveal="">
            <a href="#enquiry" className="btn btn--solid-brass">
              Make an enquiry
            </a>
            <a href={site.contact.whatsappHref} className="btn btn--line-dark">
              Chat now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** I. The Founder: Miriam, in her own words. */
export function Founder() {
  return (
    <section className="position founder on-bone" id="founder">
      <div className="wrap">
        <div className="top">
          <div className="copy">
            <div className="eyebrow" data-reveal="">
              I. &nbsp;The Founder
            </div>
            <Words lines={[founder.statement]} />
            <div className="rule40" data-reveal="" />
            <div className="paras">
              {founder.paragraphs.map((p) => (
                <p className="body-bone" data-reveal="" key={p}>
                  {p}
                </p>
              ))}
            </div>
            <div className="signature" data-reveal="">
              <span className="script">{founder.name}</span>
              <span className="role">
                {founder.role}, {site.name}
              </span>
            </div>
          </div>
          <figure>
            <Frame kind="portrait" eager src={founder.image} alt={founder.alt} sizes="(max-width: 760px) 90vw, 380px" />
          </figure>
        </div>
        <div className="band dossier" data-reveal="">
          <div className="in">
            <div className="st">
              <span className="eb">By appointment</span>
              <span className="ln">A private office for your lifestyle.</span>
            </div>
            <a href="#enquiry" className="btn btn--solid-tobacco" data-pill-hide="">
              Speak to us <span className="arr">→</span>
            </a>
            <img className="seal" src="/brand/lontier-seal.webp" alt="" width={240} height={240} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="philosophy on-bone">
      <div className="wrap">
        <div className="eyebrow" role="heading" aria-level={2} data-reveal="">
          II. &nbsp;Philosophy
        </div>
        <p className="lead plain" data-reveal="">
          Luxury has changed. Today, true luxury is measured by three things.
        </p>
        <div className="pillars">
          {pillars.map((x, i) => (
            <div key={x.t} data-reveal="">
              <div className="n">{nn(i)}</div>
              <div className="t display">{x.t}</div>
              <p>{x.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="how on-bone">
      <div className="wrap">
        <div className="hd">
          <div className="eyebrow" role="heading" aria-level={2} data-reveal="">
            IV. &nbsp;How It Works
          </div>
          <div className="script" data-reveal="">
            One message is enough to begin.
          </div>
        </div>
        <div className="steps">
          {steps.map((x, i) => (
            <div key={x.t} data-reveal="">
              <div className="n">{nn(i)}</div>
              <div className="t">{x.t}</div>
              <p>
                {x.p.map((line, li) => (
                  <span key={li}>
                    {li > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
        <div className="cta" data-reveal="">
          <a href="#enquiry" className="btn btn--solid-tobacco" data-pill-hide="">
            Begin here <span className="arr">→</span>
          </a>
          <span>No membership. No retainer. You pay for what you ask for.</span>
        </div>
      </div>
    </section>
  );
}

export function BeyondBorders() {
  return (
    <section className="beyond on-dark">
      {/* Swap to /images/beyond-map-gold-no-label.png to drop the city label on the map. */}
      <div className="bg" id="beyondBg">
        <Image
          src="/images/beyond-map-gold.png"
          alt="A gold line map of the world with a concierge bell on each continent"
          fill
          sizes="(max-width: 820px) 100vw, 50vw"
          style={{ objectFit: "contain" }}
        />
      </div>
      <div className="shade" />
      <div className="inner">
        <div className="eyebrow" data-reveal="">
          V. &nbsp;Beyond Borders
        </div>
        <Words lines={["Wherever you are.", "Whatever you need."]} />
        <p data-reveal="">
          Our work is not bound to a single city. Through a carefully selected circle of trusted partners, the same standard follows you, wherever the request takes you.
        </p>
        <div className="attrs" data-reveal="">
          <span>Absolute discretion</span>
          <span>24/7 assistance</span>
          <span>Global partner network</span>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="why on-dark">
      <div className="wrap">
        <div className="eyebrow" role="heading" aria-level={2} data-reveal="">
          VI. &nbsp;Why Us
        </div>
        <div className="list">
          {reasons.map((x, i) => (
            <div className="it" key={x.k} data-reveal="">
              <span className="n">{nn(i)}</span>
              <span className="k">{x.k}</span>
              <span className="v script">{x.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function House() {
  return (
    <section className="house on-dark">
      <div className="wrap grid">
        <div>
          <div className="eyebrow" data-reveal="">
            VII. &nbsp;The House
          </div>
          <Words lines={["To become the only local contact our clients will ever need."]} />
          <p data-reveal="">
            {site.name} was founded on two decades inside the luxury service industry: the hotels, the estates, the aviation desks and the private residences where standards are actually set.
            <br />
            We do not own the assets. We hold the relationships and we answer for them personally.
          </p>
          <p data-reveal="">The house does not publish its client list. By design.</p>
          <div className="sig script" data-reveal="">
            The Founder
          </div>
        </div>
        <Frame kind="arch" src="/images/house.jpg" alt="A long lamplit corridor with marble floors and an arched ceiling" sizes="(max-width: 760px) 90vw, 384px" />
      </div>
    </section>
  );
}

export function Quote() {
  return (
    <section className="quote on-bone">
      <div className="wrap">
        {/* Guidelines, Typography examples (stone card): monogram, gold quote mark, EB Garamond
            italic quote in Deep Burgundy, attribution in Jost caps, short gold rule. */}
        <figure className="card">
          <img className="mono" src="/brand/lontier-monogram-burgundy.svg" alt="" width={2076} height={1516} data-reveal="" />
          <div className="mark" aria-hidden="true" data-reveal="">
            {"\u201c"}
          </div>
          <Words as="blockquote" className="" lines={["\u201cTime is the most valuable thing a human being can spend.\u201d"]} />
          <figcaption className="by" data-reveal="">
            Diogenes
          </figcaption>
          <div className="r" data-reveal="" />
        </figure>
      </div>
    </section>
  );
}

export function Footer() {
  const c = site.contact;
  return (
    <footer data-pill-hide="">
      {/* Sign-off card from the guidelines (stone card, gold hairline, wax seal 88px). No email by design. */}
      <div className="signoff">
        <div className="in">
          <img className="seal" src="/brand/lontier-seal.webp" alt="Lontier gold wax seal" width={240} height={240} loading="lazy" />
          <span className="r" aria-hidden="true" />
          <span className="who">{controller.name}</span>
          <span className="role">Founder &nbsp;·&nbsp; {site.name}</span>
          <span className="ct">
            <a href={c.phoneHref}>{c.phoneDisplay}</a> · {site.place}
          </span>
          <span className="ct">{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
      <img className="divider" src="/brand/filigree-divider.png" alt="" width={665} height={92} loading="lazy" />
      <div className="sign">
        <img className="lockup" src="/brand/lontier-stacked.svg" alt={site.name} width={878} height={731} />
        <span className="pl">{site.place} &nbsp;·&nbsp; By appointment</span>
        <span className="cl script">Discretion is the service.</span>
      </div>
      <div className="base">
        <span>{site.descriptor}</span>
        <Link href="/privacy">Privacy Policy</Link>
        <span>© {site.year}</span>
      </div>
    </footer>
  );
}
