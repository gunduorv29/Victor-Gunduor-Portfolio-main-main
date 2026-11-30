import type { CSSProperties } from 'react';
import ContactForm from './components/contact-form';
import ContactLinks from './components/contact-links';

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <section id="top" className="border-b-2 border-rule" data-chapter="01" aria-labelledby="hero-title">
          <span className="chapter-ghost" aria-hidden="true">
            01
          </span>
          <div className="hero-ambient" aria-hidden="true">
            <span className="hero-orb hero-orb--gold" />
            <span className="hero-orb hero-orb--jade" />
            <span className="hero-grid" />
          </div>
          <div className="wrap pb-14 pt-12 sm:pb-20 sm:pt-16">
            <div className="hero-mark" aria-hidden="true" />
            <h1
              id="hero-title"
              className="text-[length:clamp(2.3rem,7.6vw,5.5rem)] leading-[1.04]"
            >
              <span className="block">Engineering digital products.</span>
              <span className="block">Communicating ideas.</span>
              <span className="block text-bronze">Solving real problems.</span>
            </h1>

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="hero-copy max-w-copy text-xl leading-snug sm:text-2xl">
                  I am Victor Gunduor, a frontend developer in Lagos. I make interfaces. Visual pixels & logic, backend APIs, mobile engineer; occasionally shipping new ideas wherever the problem lives, and I explain what I build in writing and on video.
                </p>
                <div className="hero-actions mt-8 flex flex-wrap gap-3">
                  <a className="btn btn-solid" href="#work" data-track="hero-work">
                    View my work
                  </a>
                  <a className="btn btn-line" href="#contact" data-track="hero-contact">
                    Get in touch
                  </a>
                  <a
                    className="btn btn-line"
                    href="https://github.com/gunduorv29"
                    rel="me noopener"
                    data-track="hero-github"
                  >
                    View GitHub
                  </a>
                </div>
              </div>
              <figure className="lg:col-span-5">
                <div className="portrait mx-auto w-full max-w-[20rem] lg:ml-auto lg:mr-4" data-tilt>
                  <img
                    src="/portrait.webp"
                    width={720}
                    height={658}
                    alt="Portrait of Victor Gunduor"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </figure>
            </div>

            <dl className="hero-notes mt-16 grid gap-x-8 gap-y-8 md:grid-cols-3">
              <div className="hero-note" style={{ '--i': 0 } as CSSProperties}>
                <dt className="text-lg font-extrabold">Engineering</dt>
                <dd className="mt-2 text-muted">
                  <span>
                    I am a co-founder of Ghonsi Proof, where I work on the frontend, the Supabase data layer and the
                    payment flows.
                  </span>{' '}
                  Client builds include a booking app and a shop with payments.{' '}
                  <a className="link text-ink" href="#work">
                    See the work
                  </a>
                  .
                </dd>
              </div>
              <div className="hero-note" style={{ '--i': 1 } as CSSProperties}>
                <dt className="text-lg font-extrabold">Communicating</dt>
                <dd className="mt-2 text-muted">
                  <span>Essays, threads and video series, and crypto research written for clients.</span>{' '}
                  <a className="link text-ink" href="#writing">
                    Read about the writing
                  </a>
                  .
                </dd>
              </div>
              <div className="hero-note" style={{ '--i': 2 } as CSSProperties}>
                <dt className="text-lg font-extrabold">Solving real problems</dt>
                <dd className="mt-2 text-muted">
                  Ghonsi Proof turns a line on a CV into a record a recruiter can check. PotAlert lets people in Lagos
                  report bad roads.{' '}
                  <a className="link text-ink" href="#ghonsi-proof">
                    Read the case study
                  </a>
                  .
                </dd>
              </div>
            </dl>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Continue to About">
            <span className="scroll-cue-track" aria-hidden="true" />
          </a>
        </section>

        <section id="about" className="section-pad border-b-2 border-rule" data-chapter="02" aria-labelledby="about-title">
          <span className="chapter-ghost" aria-hidden="true">
            02
          </span>
          <div className="wrap grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="about-title" className="title">
                About
              </h2>
              <div className="about-copy mt-6 max-w-copy space-y-5 text-lg">
                <p>
                  I came to code through writing. I wrote about crypto on X and Medium, entered video content contests,
                  then made video series and research for crypto projects. Building the interfaces myself was the next
                  step.
                </p>
                <p>
                  Today I work mainly in React and Next.js, with Supabase for data and Solana for onchain records. I
                  work across the frontend, the database and the payment flows at Ghonsi Proof. I am also studying
                  Mathematics and Computer Science at the National Open University of Nigeria.
                </p>
                <p className="about-quote border-l-4 border-gold pl-5 font-semibold">
                  I am looking for frontend or full-stack roles, contract work, and writing or research commissions
                  where explaining the product matters as much as building it.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <h3 className="sub">How I got here</h3>
              <ol className="timeline journey-timeline mt-6">
                <li>
                  <p className="font-extrabold">2021</p>
                  <p className="mt-1 text-muted">Began researching tokens and DeFi, and writing about what I found.</p>
                </li>
                <li>
                  <p className="font-extrabold">2021 to 2023</p>
                  <p className="mt-1 text-muted">
                    Fashion assistant at Scofield Creativity in Lagos. Pattern and design work, and direct sales to
                    keep and grow the customer base.
                  </p>
                </li>
                <li>
                  <p className="font-extrabold">2023</p>
                  <p className="mt-1 text-muted">Earned the freeCodeCamp Responsive Web Design certification.</p>
                </li>
                <li>
                  <p className="font-extrabold">2023 to 2024</p>
                  <p className="mt-1 text-muted">
                    Wrote and produced video content for blockchain and fintech teams, and spoke with their communities
                    to collect feedback.
                  </p>
                </li>
                <li>
                  <p className="font-extrabold">2025 to 2026</p>
                  <p className="mt-1 text-muted">
                    Built Speaking Virtue and Perfect Fingers, two client products that take payments and bookings.
                  </p>
                </li>
                <li>
                  <p className="font-extrabold">2026</p>
                  <p className="mt-1 text-muted">
                    Entered Ghonsi Proof in Convergence, a Chainlink hackathon, in the CRE and AI track.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>


        <section id="work" className="section-pad border-b-2 border-rule" data-chapter="03" aria-labelledby="work-title">
          <span className="chapter-ghost" aria-hidden="true">
            03
          </span>
          <div className="wrap">
            <h2 id="work-title" className="title">
              Selected work
            </h2>
            <p className="lead">
              Three projects in detail, then three smaller builds. Each one says what I built, what it does not do yet,
              and where you can check.
            </p>

            <article
              className="work-article mt-12 border-t-2 border-rule pt-8"
              data-index="01"
              aria-labelledby="gp-card-title"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <header className="project-header lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                  <h3 id="gp-card-title" className="text-3xl">
                    Ghonsi Proof
                  </h3>
                  <p className="mt-2 text-lg font-semibold">Verifiable career records for Web3 professionals</p>
                  <p className="mt-4 flex flex-wrap gap-2">
                    <span className="pill pill-live">Live</span>
                    <span className="pill">Chainlink Convergence entry</span>
                  </p>
                </header>
                <dl className="record-grid border-2 border-rule lg:col-span-8">
                  <div>
                    <dt>What it is</dt>
                    <dd>
                      A platform where Web3 professionals keep a record of their work. Each proof goes to decentralised
                      storage and a hash of it is written to Solana with a timestamp. One link shares the record with a
                      recruiter.
                    </dd>
                  </div>
                  <div>
                    <dt>My part</dt>
                    <dd>
                      I am a co-founder and one of four builders. I work on the frontend, the Supabase data layer and the
                      payment flows.
                    </dd>
                  </div>
                  <div>
                    <dt>Built with</dt>
                    <dd>Next.js 15, React 19, Supabase, an Express API on Render, and Solana.</dd>
                  </div>
                  <div>
                    <dt>Where to check</dt>
                    <dd className="flex flex-wrap gap-x-5 gap-y-1">
                      <a className="link" href="#ghonsi-proof">
                        Read the case study
                      </a>
                      <a className="link" href="https://ghonsiproof.com" rel="noopener">
                        Live site
                      </a>
                      <a className="link" href="https://chain.link/hack-26/projects/ghonsi-proof" rel="noopener">
                        Hackathon entry
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </article>


            <article
              className="work-article mt-12 border-t-2 border-rule pt-8"
              data-index="02"
              aria-labelledby="pf-title"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <header className="project-header lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                  <h3 id="pf-title" className="text-3xl">
                    Perfect Fingers
                  </h3>
                  <p className="mt-2 text-lg font-semibold">Booking app for a braiding studio</p>
                  <p className="mt-4 flex flex-wrap gap-2">
                    <span className="pill">Client project</span>
                    <span className="pill">2026</span>
                  </p>
                </header>
                <dl className="record-grid border-2 border-rule lg:col-span-8">
                  <div>
                    <dt>What it does</dt>
                    <dd>
                      Clients choose a service, a date and a time. The studio confirms, completes or cancels each booking
                      and blocks days off from an admin dashboard that shows seven days of revenue.{' '}
                      <span>It was built as a custom alternative to a paid scheduling service.</span>
                    </dd>
                  </div>
                  <div>
                    <dt>Built with</dt>
                    <dd>
                      React 19, Vite, Tailwind CSS, React Router, TanStack Query, Supabase (sign-in, Postgres and
                      row-level security), Recharts and date-fns.
                    </dd>
                  </div>
                  <div>
                    <dt>Data and access</dt>
                    <dd>
                      Four tables, each with row-level security: profiles, services, blocked dates and appointments.
                      Eleven policies decide who can read or change each row, and the database itself checks roles and
                      booking statuses.
                    </dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>More than 100 real bookings so far.</dd>
                  </div>
                  <div>
                    <dt>Next change</dt>
                    <dd>
                      Enforce one booking per time slot in the database. Today a taken slot is hidden in the interface,
                      which does not stop two people booking at the same moment.
                    </dd>
                  </div>
                  <div>
                    <dt>Where to check</dt>
                    <dd className="flex flex-wrap gap-x-5 gap-y-1">
                      <a
                        className="link"
                        href="https://github.com/gunduorv29/Perfect-Fingers-booking-app"
                        rel="noopener"
                      >
                        Code on GitHub
                      </a>
                      <a
                        className="link"
                        href="https://github.com/gunduorv29/Perfect-Fingers-booking-app/blob/main/supabase/schema.sql"
                        rel="noopener"
                      >
                        Database schema
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </article>


            <article
              className="work-article mt-12 border-t-2 border-rule pt-8"
              data-index="03"
              aria-labelledby="sv-title"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <header className="project-header lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                  <h3 id="sv-title" className="text-3xl">
                    Speaking Virtue
                  </h3>
                  <p className="mt-2 text-lg font-semibold">Shop and payments for a Catholic organisation</p>
                  <p className="mt-4 flex flex-wrap gap-2">
                    <span className="pill">Client project</span>
                    <span className="pill">2025 to 2026</span>
                  </p>
                </header>
                <dl className="record-grid border-2 border-rule lg:col-span-8">
                  <div>
                    <dt>What it does</dt>
                    <dd>
                      A web storefront and an Expo app for the organisation, with shop, cart, articles and about screens,
                      and checkout through Paystack or Flutterwave.
                    </dd>
                  </div>
                  <div>
                    <dt>Payments backend</dt>
                    <dd>
                      An Express API starts each payment, confirms it with the provider, serves success and failure
                      pages, and receives webhooks. Webhook signatures are checked before anything is trusted. Dollar
                      prices are converted for Paystack at a rate set in configuration.
                    </dd>
                  </div>
                  <div>
                    <dt>Built with</dt>
                    <dd>
                      Express, Paystack and Flutterwave. Expo 54, React Native and TypeScript for the app. HTML, Tailwind
                      CSS and JavaScript for the web page.
                    </dd>
                  </div>
                  <div>
                    <dt>Next change</dt>
                    <dd>
                      Cart sessions are held in server memory, so a restart clears them. A database table would keep
                      them.
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            <div className="mt-12 border-t-2 border-rule pt-8">
              <h3 className="text-3xl">Smaller builds</h3>
              <div className="mini-grid mt-8">
                <article aria-labelledby="pot-title" className="mini-card border-2 border-rule p-6">
                  <h4 id="pot-title" className="text-xl">
                    PotAlert
                  </h4>
                  <p className="mt-1 text-sm font-bold text-bronze">
                    <span>University project</span>, 2026
                  </p>
                  <p className="mt-4">
                    Report bad roads in Lagos. It takes a photo, reads the GPS position, finds the street name through
                    OpenStreetMap and pins the report on a map.
                  </p>
                  <p className="mt-3 text-muted">
                    <span className="font-bold text-ink">Next change:</span> move the reports from the browser into a
                    shared database, so everyone sees the same map.
                  </p>
                  <p className="mt-4">
                    <a className="link" href="https://github.com/gunduorv29/Porthole-mobile-app" rel="noopener">
                      Code on GitHub
                    </a>
                  </p>
                </article>
                <article aria-labelledby="ag-title" className="mini-card border-2 border-rule p-6">
                  <h4 id="ag-title" className="text-xl">
                    AuthGuard
                  </h4>
                  <p className="mt-1 text-sm font-bold text-bronze">
                    <span>University project</span>, 2026
                  </p>
                  <p className="mt-4">
                    A two-step sign-in demo in a single HTML file: a one-time code step, then a fingerprint or face check
                    through WebAuthn.
                  </p>
                  <p className="mt-3 text-muted">
                    <span className="font-bold text-ink">Next change:</span> create and check the code on the server,
                    and send it by email from there. Today it is a frontend demonstration, so accounts live in the
                    browser and the code is made there.
                  </p>
                </article>
                <article aria-labelledby="sw-title" className="mini-card border-2 border-rule p-6">
                  <h4 id="sw-title" className="text-xl">
                    Stackweck
                  </h4>
                  <p className="mt-1 text-sm font-bold text-bronze">Concept, 2025</p>
                  <p className="mt-4">
                    My first idea for this site: a community where developers and designers find each other and build
                    products. It never grew past the interface, so I turned its code into this page.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>


        <section
          id="ghonsi-proof"
          className="section-pad border-b-2 border-rule bg-panel"
          data-chapter="04"
          aria-labelledby="gp-title"
        >
          <span className="chapter-ghost" aria-hidden="true">
            04
          </span>
          <div className="wrap">
            <h2 id="gp-title" className="title">
              Ghonsi Proof, a case study
            </h2>
            <p className="lead">How a Solana product makes work history checkable, and the parts of it I built.</p>

            <div className="mt-12 grid gap-8 border-t-2 border-rule pt-8 lg:grid-cols-12">
              <h3 className="sub lg:col-span-4">The problem</h3>
              <div className="max-w-copy space-y-4 text-lg lg:col-span-8">
                <p>
                  A line on a CV is easy to write and hard to check. In Web3 much of the work happens in public chats,
                  pseudonymous accounts and short bounties, so a recruiter has little to check a claim against.
                </p>
                <p>
                  Ghonsi Proof lets a professional keep a record of their work that someone else can verify. It was
                  entered in Convergence, a Chainlink hackathon, in the CRE and AI track. The entry lists four builders,
                  and I am one of them.
                </p>
              </div>
            </div>

            <div className="mt-10 border-t-2 border-rule pt-8">
              <h3 className="sub">How a proof travels</h3>
              <ol className="flow-steps mt-6 grid gap-6 md:grid-cols-5">
                <li className="border-t-2 border-rule pt-4">
                  <p className="font-extrabold">Upload</p>
                  <p className="mt-1 text-muted">A professional uploads proof of a piece of work.</p>
                </li>
                <li className="border-t-2 border-rule pt-4">
                  <p className="font-extrabold">Store</p>
                  <p className="mt-1 text-muted">The file goes to decentralised storage.</p>
                </li>
                <li className="border-t-2 border-rule pt-4">
                  <p className="font-extrabold">Anchor</p>
                  <p className="mt-1 text-muted">
                    A cryptographic hash of the file is written to Solana with a timestamp.
                  </p>
                </li>
                <li className="border-t-2 border-rule pt-4">
                  <p className="font-extrabold">Share</p>
                  <p className="mt-1 text-muted">One portfolio link carries the whole record.</p>
                </li>
                <li className="border-t-2 border-rule pt-4">
                  <p className="font-extrabold">Check</p>
                  <p className="mt-1 text-muted">A recruiter reviews the timestamps and the ownership data.</p>
                </li>
              </ol>
              <p className="mt-4 text-sm text-muted">
                This flow follows the project description on the hackathon page.
              </p>
            </div>


            <div className="mt-10 grid gap-8 border-t-2 border-rule pt-8 lg:grid-cols-12">
              <h3 className="sub lg:col-span-4">My part</h3>
              <div className="lg:col-span-8">
                <p className="max-w-copy text-lg">
                  I work across the frontend, the Supabase data layer and the payment flows, with three teammates. The
                  parts I can point to:
                </p>
                <ul className="bullets mt-5 max-w-copy text-lg">
                  <li>
                    <span className="font-bold">Moving the beta to Next.js.</span> I took the early React and Vite
                    version to Next.js and fixed what broke on the way: environment variable mismatches, hydration
                    errors, and sign-in conflicts between wallet users and email users.
                  </li>
                  <li>
                    <span className="font-bold">Securing the data layer.</span> I worked on the Supabase schemas and
                    row-level security policies, and audited <span>all 49 public tables</span>.
                  </li>
                  <li>
                    <span className="font-bold">Payments that are counted once.</span> Credits are bought with USDT on
                    Solana. I worked on the transfer handling and the backend check, which records each transaction
                    signature so a payment is not credited twice. I also fixed a database function that ignored
                    purchased credits.
                  </li>
                  <li>
                    <span className="font-bold">Wallets for everyone.</span> Wallet users follow Phantom&apos;s
                    recommended transaction flow. People who are new to Web3 get a custodial wallet instead.
                  </li>
                  <li>
                    <span className="font-bold">An invite flow for hirers.</span> A hirer can be invited and claim the
                    invite before they have an account, with the claim done in a single atomic database call.
                  </li>
                  <li>
                    <span className="font-bold">The AI chat page.</span> I redesigned it with instant feedback on send,
                    a collapsible sidebar, a slide-in canvas for document generation and a payment modal.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 grid gap-8 border-t-2 border-rule pt-8 lg:grid-cols-12">
              <h3 className="sub lg:col-span-4">Two decisions</h3>
              <div className="max-w-copy space-y-6 text-lg lg:col-span-8">
                <div>
                  <h4 className="text-xl">Two kinds of account, one record</h4>
                  <p className="mt-2">
                    Some people arrive with a Phantom wallet and some have never used one. Supporting both meant two
                    sign-in paths that had to end in the same account, and one of the harder problems sat where the two
                    met. The custodial wallet lowers the barrier to entry, and it trades away some self-custody to do it.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl">Payments need a memory</h4>
                  <p className="mt-2">
                    A transfer on Solana is public, so anyone can copy a signature and present it again. The backend has
                    to remember which signatures it has already counted, and it has to do that before it adds any
                    credit.
                  </p>
                </div>
              </div>
            </div>


            <div className="mt-10 grid gap-8 border-t-2 border-rule pt-8 lg:grid-cols-12">
              <h3 className="sub lg:col-span-4">Where to check</h3>
              <ul className="space-y-2 text-lg lg:col-span-8">
                <li>
                  <a className="link" href="https://ghonsiproof.com" rel="noopener" data-track="ghonsi-live">
                    The live product
                  </a>
                </li>
                <li>
                  <a
                    className="link"
                    href="https://chain.link/hack-26/projects/ghonsi-proof"
                    rel="noopener"
                    data-track="ghonsi-hackathon"
                  >
                    The Convergence hackathon entry
                  </a>
                  , which credits the four builders
                </li>
              </ul>
            </div>
          </div>
        </section>


        <section
          id="approach"
          className="section-pad border-b-2 border-rule"
          data-chapter="05"
          aria-labelledby="approach-title"
        >
          <span className="chapter-ghost" aria-hidden="true">
            05
          </span>
          <div className="wrap">
            <h2 id="approach-title" className="title">
              How I build
            </h2>
            <p className="lead">Four habits, each tied to something you can open and read.</p>
            <div className="approach-grid mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
              <div className="approach-card border-t-2 border-rule pt-5">
                <h3 className="text-xl">Let the database enforce the rules</h3>
                <p className="mt-2 text-muted">
                  In Perfect Fingers, row-level security decides who can read or change each row, and the database
                  checks roles and booking statuses. The interface helps people, but it is not the lock.
                </p>
              </div>
              <div className="approach-card border-t-2 border-rule pt-5">
                <h3 className="text-xl">Check on the server, not in the browser</h3>
                <p className="mt-2 text-muted">
                  In Speaking Virtue the backend confirms every payment with the provider and checks webhook
                  signatures. My AuthGuard demo is the counter-example: it makes its one-time code in the browser, which
                  is fine for a demo and wrong for a product.
                </p>
              </div>
              <div className="approach-card border-t-2 border-rule pt-5">
                <h3 className="text-xl">Design the empty and failed states</h3>
                <p className="mt-2 text-muted">
                  In Perfect Fingers a fully booked day says so, and a taken slot disappears instead of failing later.
                  The contact form on this page says a message was sent only when the server confirms it.
                </p>
              </div>
              <div className="approach-card border-t-2 border-rule pt-5">
                <h3 className="text-xl">Write down what a project does not do</h3>
                <p className="mt-2 text-muted">
                  Every project above ends with the change I would make next. A list of limits tells a team what to test
                  first and shows how I think about risk.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="writing"
          className="section-pad border-b-2 border-rule bg-panel"
          data-chapter="06"
          aria-labelledby="writing-title"
        >
          <span className="chapter-ghost" aria-hidden="true">
            06
          </span>
          <div className="wrap">
            <h2 id="writing-title" className="title">
              Writing, research and content
            </h2>
            <p className="lead">
              Before I built interfaces, I explained crypto to people who were not in it. It still shapes how I design:
              if a screen needs a paragraph of explanation, the screen is wrong.
            </p>
            <dl className="record-grid mt-10 border-2 border-rule">
              <div>
                <dt>Essays</dt>
                <dd>
                  Long-form essays on Medium as Lord Gunduor. One is a monthly series, The Insatiable Nature of Man, on
                  faith, young Nigerians and personal reflection.
                </dd>
              </div>
              <div>
                <dt>Threads and articles</dt>
                <dd>
                  Articles and threads on X, written while I was researching crypto.{' '}
                  <a className="link" href="https://x.com/Lordgunduor" rel="me noopener">
                    Follow on X
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt>Video</dt>
                <dd>I entered video content contests and won, then moved on to producing video series.</dd>
              </div>
              <div>
                <dt>Content for clients</dt>
                <dd>
                  2023 to 2024: I wrote and produced video content for blockchain and fintech platforms, including
                  NUCOCLOUD, RE.AL, Bitgert, Clave and XCHAINGE, and for Tech-with-Iroh. I spoke with their community
                  members to collect feedback.
                </dd>
              </div>
              <div>
                <dt>Research</dt>
                <dd>
                  Token and DeFi research since about 2021, including engagements with Ironside Academy in 2022 and
                  Ekolance GmbH in 2023.
                </dd>
              </div>
            </dl>
            <p className="mt-8 max-w-copy text-lg font-semibold">
              Research taught me what newcomers misunderstand. Writing taught me to say it plainly. Frontend lets me
              build the answer into the product.
            </p>
          </div>
        </section>


        <section id="skills" className="section-pad border-b-2 border-rule" data-chapter="07" aria-labelledby="skills-title">
          <span className="chapter-ghost" aria-hidden="true">
            07
          </span>
          <div className="wrap">
            <h2 id="skills-title" className="title">
              Skills, and where each one shows up
            </h2>
            <p className="lead">
              Only things I have used in the projects on this page. There are no percentage bars, because a bar does
              not tell you what I can build.
            </p>
            <dl className="record-grid mt-10 border-2 border-rule">
              <div>
                <dt>Frontend</dt>
                <dd>
                  React (Perfect Fingers, Ghonsi Proof), Next.js (Ghonsi Proof), Vite, React Router and TanStack Query
                  (Perfect Fingers), Tailwind CSS (Perfect Fingers, Speaking Virtue, this page), Framer Motion and
                  Recharts (Perfect Fingers), Leaflet maps (PotAlert), semantic HTML and keyboard-friendly interfaces
                  (this page).
                </dd>
              </div>
              <div>
                <dt>Mobile</dt>
                <dd>React Native with Expo and TypeScript (Speaking Virtue app).</dd>
              </div>
              <div>
                <dt>Data and backend</dt>
                <dd>
                  Supabase sign-in, Postgres and row-level security (Perfect Fingers, Ghonsi Proof). SQL schema design
                  (Perfect Fingers). Express APIs (Speaking Virtue, Ghonsi Proof).
                </dd>
              </div>
              <div>
                <dt>Payments and onchain</dt>
                <dd>
                  Paystack and Flutterwave (Speaking Virtue). Solana transactions, USDT payments and the Phantom wallet
                  (Ghonsi Proof).
                </dd>
              </div>
              <div>
                <dt>Security and sign-in</dt>
                <dd>
                  Webhook signature checks (Speaking Virtue). WebAuthn and one-time codes (AuthGuard). Row-level security
                  policies (Perfect Fingers).
                </dd>
              </div>
              <div>
                <dt>Writing and research</dt>
                <dd>Long-form essays, threads, video scripts and production, and token and DeFi research.</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Git and GitHub, ESLint, npm and the Tailwind CLI.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="contact" className="section-pad" data-chapter="08" aria-labelledby="contact-title">
          <span className="chapter-ghost" aria-hidden="true">
            08
          </span>
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="contact-title" className="title">
                Get in touch
              </h2>
              <p className="lead">
                I am open to frontend and full-stack roles, contract work, and writing or research commissions. Tell me
                what you are building and when you need it.
              </p>
              <ContactLinks />
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
              <noscript>
                <p className="text-lg">
                  This form needs JavaScript. You can write to me at{' '}
                  <a className="link" href="mailto:Gunduorv29@gmail.com">
                    Gunduorv29@gmail.com
                  </a>
                  .
                </p>
              </noscript>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer border-t-2 border-rule bg-panel">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
          <p>© 2026 Victor Gunduor. Lagos, Nigeria.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
            <li>
              <a className="link" href="https://github.com/gunduorv29" rel="me noopener">
                GitHub
              </a>
            </li>
            <li>
              <a className="link" href="#top">
                Back to top
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

