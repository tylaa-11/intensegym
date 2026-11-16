import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { describeRates } from "@/lib/gym-rates";
import racksPhoto from "@/assets/intense-photo-refresh/court.asset.json";
import courtPhoto from "@/assets/intense-photo-refresh/mural.asset.json";
import weightsPhoto from "@/assets/intense-photo-refresh/weights.asset.json";
import logo from "@/assets/image-5.png.asset.json";

const TITLE = "Intense Gym Las Piñas – 24-hour gym, basketball & pickleball in BF Resort Village";
const DESC =
  "Intense Gym on JB Tan St., BF Resort Village, Las Piñas City. Open 24 hours for members, walk-ins 8AM–10PM. Gym, personal training, basketball & pickleball courts. ₱500 lifetime membership.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const PHONE = "tel:+639054162455";
const PHONE_LABEL = "(0905) 416-2455";
const ADDRESS = "JB Tan St., BF Resort Village, Las Piñas City";
const MAPS = "https://maps.app.goo.gl/mCJnjEZdvV7YpTCr8";
const FB = "https://www.facebook.com/share/19pMgjb3S3/";

const btn = "clip-btn inline-flex items-center justify-center px-7 py-3 font-display uppercase tracking-wider text-lg transition-transform hover:-translate-y-0.5";
const btnRed = `${btn} bg-primary text-primary-foreground hover:brightness-110`;
const btnGhost = `${btn} border-2 border-foreground text-foreground hover:bg-foreground hover:text-background`;


function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="mb-2 flex items-center gap-2 font-display uppercase tracking-[0.3em] text-primary">
        <span className="text-xl">»</span> {kicker}
      </p>
      <h2 className="text-5xl md:text-7xl">{title}</h2>
    </div>
  );
}

const nav = [
  ["Home", "#home"],
  ["Rates", "#rates"],
  ["Programs", "#programs"],
  ["Gallery", "#gallery"],
  ["Visit Us", "#visit"],
] as const;

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2 font-display text-2xl uppercase">
          <img src={logo.url} alt="" className="h-10 w-10" />
          Intense<span className="text-primary"> Gym</span>
        </a>
        <nav className="hidden gap-8 md:flex">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="font-display uppercase tracking-wider text-muted-foreground hover:text-primary">{l}</a>
          ))}
        </nav>
        <a href={PHONE} className={`${btnRed} hidden !px-5 !py-2 !text-base md:inline-flex`}>Call Us</a>
        <button type="button" className="font-display text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? "✕" : "☰"}</button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="flex flex-col border-t border-border px-5 py-3 md:hidden">
          {nav.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 font-display text-xl uppercase">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-border py-20 md:py-28">
      <img src={weightsPhoto.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center opacity-45" />
      <div className="absolute inset-0 bg-background/55" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="max-w-4xl">
          <div className="mb-6 flex flex-wrap gap-3">
            <span className="clip-btn bg-primary px-4 py-1 font-display uppercase tracking-wider">Open 24 Hours</span>
            <span className="clip-btn border border-foreground px-4 py-1 font-display uppercase tracking-wider">Walk-ins 8AM–10PM</span>
          </div>
          <h1 className="text-[22vw] leading-[0.85] sm:text-8xl md:text-[11rem]">
            Intense<br /><span className="text-primary">Gym</span>
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">BF Resort Village's home of heavy lifting, hoops and pickleball. Las Piñas City.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className={btnRed}>Join Now</a>
            <a href={PHONE} className={btnGhost}>Call Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Access() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <img src={racksPhoto.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center opacity-40" />
      <div className="absolute inset-0 bg-background/35" />
      <div className="mx-auto grid max-w-7xl gap-px bg-border md:grid-cols-2">
        <div className="relative bg-primary/90 p-8">
          <h3 className="text-4xl">24/7 Member Access</h3>
          <p className="mt-2 text-lg">Tap your RFID card, any hour, every day. The gym never closes.</p>
        </div>
        <div className="relative bg-surface/90 p-8">
          <h3 className="text-4xl">Walk-ins: 8AM–10PM</h3>
          <p className="mt-2 text-lg text-muted-foreground">No membership? Drop in daily from 8:00 AM to 10:00 PM.</p>
        </div>
      </div>
    </section>
  );
}

function Membership() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <img src={courtPhoto.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center opacity-35" />
      <div className="absolute inset-0 bg-background/75" />
      <div className="relative mx-auto max-w-7xl px-5 py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionTitle kicker="Membership" title="Pay once. Lift forever." />
          <p className="text-lg text-muted-foreground">One-time lifetime membership with your own RFID card. Unlock 24-hour access and member rates on everything — gym, training, courts.</p>
          <ul className="mt-6 space-y-2 text-lg">
            {["24-hour gym access", "₱1,500/month gym (₱1,300 students)", "Lower PT, basketball & pickleball rates"].map((t) => (
              <li key={t} className="flex gap-3"><span className="text-primary">▶</span>{t}</li>
            ))}
          </ul>
        </div>
        <div className="relative border-2 border-primary bg-surface/95 p-10 text-center">
          <p className="font-display uppercase tracking-[0.3em] text-muted-foreground">Lifetime Membership + RFID Card</p>
          <p className="my-4 font-display text-8xl text-primary md:text-9xl">₱500</p>
          <p className="font-display text-xl uppercase">One-time. That's it.</p>
          <a href="#contact" className={`${btnRed} mt-8`}>Join Now</a>
        </div>
        </div>
      </div>
    </section>
  );
}

function Rates() {
  const tabs = Object.keys(describeRates) as Array<keyof typeof describeRates>;
  const [tab, setTab] = useState<keyof typeof describeRates>(tabs[0] ?? "Gym");
  const current = describeRates[tab] ?? describeRates["Gym"];
  return (
    <section id="rates" className="clip-angle-t bg-surface pb-24 pt-32">
      <div className="mx-auto max-w-5xl px-5">
        <SectionTitle kicker="Rates" title="Current rates." />
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button type="button" key={t} onClick={() => setTab(t)} aria-pressed={t === tab}
              className={`clip-btn px-5 py-2 font-display uppercase tracking-wider ${t === tab ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="hidden overflow-x-auto border border-border bg-background sm:block">
          <table className="w-full min-w-[480px] text-left">
            <thead>
              <tr className="border-b border-border font-display uppercase tracking-wider">
                <th scope="col" className="p-4">{tab}</th>
                {current.columns.map((column) => <th scope="col" key={column} className="p-4 text-primary">{column}</th>)}
              </tr>
            </thead>
            <tbody>
              {current.rows.map((r) => (
                <tr key={r.item} className="border-b border-border last:border-0">
                  <td className="p-4 font-semibold">{r.item}</td>
                  {r.prices.map((price, index) => (
                    <td key={`${r.item}-${index}`} className={`p-4 font-display text-xl ${index === 0 ? "text-primary" : "text-muted-foreground"}`}>{price}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-3 sm:hidden">
          {current.rows.map((row) => (
            <article key={row.item} className="border border-border bg-background p-4">
              <h3 className="text-xl">{row.item}</h3>
              <dl className="mt-3 space-y-3">
                {row.prices.map((price, index) => (
                  <div key={`${row.item}-${index}`} className="border-t border-border pt-2">
                    <dt className="text-sm text-muted-foreground">{current.columns[index] ?? "Rate"}</dt>
                    <dd className="mt-1 break-words font-display text-lg text-primary">{price}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Lifetime Membership with RFID Card: ₱500 one-time.</p>
      </div>
    </section>
  );
}

const programs = [
  { t: "Personal Training", d: "One-on-one sessions with 30-day, 3-month, and 6-month options, or per-session training." },
  { t: "Basketball Coaching", d: "Skill sessions on our half court. Per session or a 10-session program." },
  { t: "Pickleball Coaching", d: "2-hour coaching for pairs, or group coaching for up to 6 players." },
  { t: "Paddle Rental", d: "No paddle? No problem. Rent one at the court for ₱150." },
];

function Programs() {
  return (
    <section id="programs" className="relative isolate overflow-hidden border-y border-border">
      <img src={weightsPhoto.url} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center opacity-35" />
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative mx-auto max-w-7xl px-5 py-24">
        <SectionTitle kicker="Programs" title="Train. Play. Repeat." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <div key={p.t} className="group relative border border-border bg-surface/95 p-7 transition-colors hover:border-primary">
              <span className="font-display text-6xl text-primary/30 group-hover:text-primary">0{i + 1}</span>
              <h3 className="mt-4 text-3xl">{p.t}</h3>
              <p className="mt-3 text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-muted-foreground">Facilities: gym floor with power racks, plate-loaded machines & turf sled lane · basketball half court · pickleball court.</p>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="border-y border-border bg-surface py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle kicker="Gallery" title="Inside the iron." />
        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          <img src={weightsPhoto.url} alt="Free-weights area with benches and machines" className="col-span-2 row-span-2 h-full w-full border border-border object-cover" />
          <img src={courtPhoto.url} alt="Pickleball court beside the Intense Gym mural" className="col-span-2 h-full w-full border border-border object-cover" />
          <img src={racksPhoto.url} alt="Red power racks and plate-loaded machines" className="col-span-2 h-full w-full border border-border object-cover" />
        </div>
      </div>
    </section>
  );
}

const googleReviews = [
  {
    author: "Austin",
    date: "6 months ago",
    text: "Absolutely great gym. The price are reasonable too! I really liked working out here with my friends, and the equipment they have are so good.",
    authorUrl: "https://www.google.com/maps/contrib/107241594075017769655/reviews",
  },
  {
    author: "Cris D",
    date: "a month ago",
    text: "Honestly, for a small gym, it’s actually good for its price! You got what you need except treadmill but that’s fine! I think there’s a treadmill but idk if it was working haha",
    authorUrl: "https://www.google.com/maps/contrib/113331476651556504251/reviews",
  },
  {
    author: "hiroyuki heike",
    date: "2 years ago",
    text: "They have great fitness equipment, great staff, and delicious protein smoothies.",
    authorUrl: "https://www.google.com/maps/contrib/100441869408962787487/reviews",
  },
  {
    author: "Crazy MLG Macky",
    date: "3 months ago",
    text: "TOP NOTCH EQUIPMENT!!!",
    authorUrl: "https://www.google.com/maps/contrib/106413975074724528992/reviews",
  },
  {
    author: "O'llen So",
    date: "2 years ago",
    text: "Good equipment,good lighting,friendly people",
    authorUrl: "https://www.google.com/maps/contrib/108162500825735685514/reviews",
  },
];

function Reviews() {
  return (
    <section id="reviews" className="border-y border-border bg-surface py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[minmax(220px,0.7fr)_2fr] lg:gap-14">
          <div>
            <SectionTitle kicker="Google Reviews" title="Rated by visitors." />
            <div className="border-l-4 border-primary pl-5">
              <p className="font-display text-6xl text-foreground">4.9<span className="text-2xl text-muted-foreground"> / 5</span></p>
              <p className="mt-2 text-primary" aria-label="Rated 4.9 out of 5 stars">★★★★★</p>
              <p className="mt-2 text-muted-foreground">10 Google reviews</p>
              <a href="https://maps.app.goo.gl/i768JDvGm7iPAyq26" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex font-display uppercase text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">
                See all on Google Maps
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {googleReviews.map((review) => (
              <article key={review.author} className="flex min-h-52 flex-col border border-border bg-background p-5">
                <p className="text-primary" aria-label="5 out of 5 stars">★★★★★</p>
                <p className="mt-4 flex-1 text-foreground">“{review.text}”</p>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-border pt-3 text-sm">
                  <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:text-primary">{review.author}</a>
                  <span className="text-muted-foreground">{review.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-5 text-right text-xs text-muted-foreground">Reviews and ratings from Google Maps.</p>
      </div>
    </section>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20).regex(/^[0-9+()\-\s]+$/, "Enter a valid phone"),
  interest: z.enum(["Membership", "Personal Training", "Basketball", "Pickleball"]),
  message: z.string().trim().max(1000).optional(),
});

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const input = "w-full border border-input bg-background px-4 py-3 text-foreground outline-none focus:border-primary";
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = schema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    e.currentTarget.reset();
  }
  return (
    <div id="contact" className="border border-border bg-surface p-8">
      <h3 className="text-4xl">Send an Inquiry</h3>
      <p className="mt-3 text-sm text-muted-foreground">Online inquiries aren’t connected yet. Call {PHONE_LABEL} to contact the gym.</p>
      {sent ? (
        <p className="mt-6 text-lg">No message was sent. Please call <a href={PHONE} className="text-primary underline">{PHONE_LABEL}</a> to contact the gym.</p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <div><input name="name" aria-label="Name" placeholder="Name" className={input} maxLength={100} />{errors["name"] && <p className="mt-1 text-sm text-primary">{errors["name"]}</p>}</div>
          <div><input name="phone" type="tel" aria-label="Phone" placeholder="Phone" className={input} maxLength={20} />{errors["phone"] && <p className="mt-1 text-sm text-primary">{errors["phone"]}</p>}</div>
          <select name="interest" aria-label="Interest" className={input} defaultValue="Membership">
            {["Membership", "Personal Training", "Basketball", "Pickleball"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <textarea name="message" aria-label="Message" rows={4} placeholder="Message" className={input} maxLength={1000} />
          <button type="submit" className={`${btnRed} w-full`}>Check Inquiry</button>
        </form>
      )}
    </div>
  );
}

function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-7xl px-5 py-24">
      <SectionTitle kicker="Visit Us" title="Come get some." />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-3 text-lg">
            <p><span className="font-display uppercase text-primary">Address · </span>{ADDRESS}</p>
            <p><span className="font-display uppercase text-primary">Phone · </span><a href={PHONE} className="underline hover:text-primary">{PHONE_LABEL}</a></p>
            <p><span className="font-display uppercase text-primary">Hours · </span>Open daily, 24 hours. Walk-ins 8:00 AM–10:00 PM.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className={btnRed}>Get Directions</a>
            <a href={FB} target="_blank" rel="noopener noreferrer" className={btnGhost}>Facebook</a>
            <a href={PHONE} className={btnGhost}>Call</a>
          </div>
          <iframe
            title="Intense Gym map"
            className="h-80 w-full border border-border grayscale"
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent("Intense Gym, JB Tan St, BF Resort Village, Las Piñas City")}&output=embed`}
          />
        </div>
        <Contact />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-primary bg-surface">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="Intense Gym logo" className="mb-3 h-24 w-24" />
          <p className="font-display text-3xl uppercase">Intense<span className="text-primary"> Gym</span></p>
        </div>
        <div className="text-muted-foreground">
          <p>{ADDRESS}</p>
          <a href={PHONE} className="hover:text-primary">{PHONE_LABEL}</a>
        </div>
        <div className="text-muted-foreground">
          <p>Open daily, 24 hours</p>
          <p>Walk-ins: 8:00 AM – 10:00 PM</p>
        </div>
      </div>
      <p className="border-t border-border py-4 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Intense Gym</p>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Access />
        <Membership />
        <Rates />
        <Programs />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </div>
  );
}
