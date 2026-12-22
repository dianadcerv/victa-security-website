import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { SECURITY_LAMINATE_VS_FILM_FAQ } from '../data/securityLaminateVsFilmFaq';
import { VICTA_CONTACT } from '../data/samRegistration';

const PAGE_TITLE =
  "Security Laminate vs Security Window Film: What's the Difference? | Victa";
const PAGE_DESCRIPTION =
  'Security laminate and security window film both go on existing glass. See how they differ in thickness, strength and testing, from Victa Security Solutions LLC in Chicago.';

const comparisonRows = [
  {
    label: 'What it is',
    film: 'Polyester film applied to existing glass',
    laminate: 'Thick, multi-layer laminate applied to existing glass',
    laminatedGlass: 'New glass pane with an interlayer, made at the factory',
  },
  {
    label: 'Retrofit on existing glass?',
    film: 'Yes',
    laminate: 'Yes',
    laminatedGlass: 'No, the glass is replaced',
  },
  {
    label: 'Typical thickness',
    film: 'Commonly 8 to 14 mil for commercial security film',
    laminate: 'SL-15: 15 mil; SL-31: 31 mil',
    laminatedGlass: 'Pane and interlayer vary by system',
  },
  {
    label: 'Published strength',
    film: "Varies by product; check the manufacturer's data sheet",
    laminate: 'SL-15: 420 psi break strength; SL-31: 1,100 psi break strength',
    laminatedGlass: 'Varies by system',
  },
  {
    label: 'Best for',
    film: 'Holding broken glass together; delaying entry when attached to the frame',
    laminate:
      'Forced-entry delay on existing doors, windows and sidelites; SL-31 for prolonged or targeted attacks',
    laminatedGlass: 'New construction or full replacement where a rated system is specified',
  },
];

const whatItDoes = [
  'Applies directly to the glass you already have without replacing windows or storefronts.',
  'Holds damaged glass together after impact so it doesn\'t collapse right away.',
  'Delays forced entry and smash-and-grab attempts to buy time for response.',
  'Stays optically clear (87% visible light transmitted) and rejects 99% of UV.',
];

const whatItDoesNot = [
  "It doesn't guarantee that no one gets in. The goal is delay.",
  {
    text: (
      <>
        SL-15 and SL-31 are forced-entry products, not automatically bullet-resistant. Bullet resistance is a{' '}
        <strong className="text-slate-200 font-semibold">BR</strong> tier question (and SL-31 only on specific glass
        types and thicknesses) that depends on the glass and full assembly. You can see the specs on the{' '}
        <Link to="/clear-armor" className="text-amber-500 hover:text-amber-400 font-semibold">
          Clear-Armor page
        </Link>
        .
      </>
    ),
  },
  "It doesn't fix weak frames, worn locks, or failing doors.",
  "It doesn't replace alarms, procedures, or trained people.",
];

const assessmentSteps = [
  {
    title: 'Deep Dive Assessment',
    body:
      'I walk your site, check your glass, frames, and entry points, and talk through your specific risks.',
  },
  {
    title: 'Custom Recommendations',
    body:
      'You get an opening-by-opening recommendation for the right laminate, or a straight answer if another fix makes more sense.',
  },
  {
    title: 'Strategic Implementation',
    body:
      "As an official Clear-Armor Ambassador, I guide your project from initial walkthrough through contract and stay with you as your ongoing point of contact long after closeout. Once your agreement is signed, Clear-Armor's certified installation team works directly with your team to handle exact scheduling and installation.",
  },
];

const costFactors = [
  {
    title: 'Glass area and panel count',
    body: 'Total square footage and number of doors, sidelites, and panes.',
  },
  {
    title: 'Laminate tier by opening',
    body: 'Street-level entries may need heavier protection than upper or interior glass.',
  },
  {
    title: 'Glass and frame condition',
    body: 'Existing glass type, seals, and framing affect prep and edge work.',
  },
  {
    title: 'Access and scheduling',
    body: 'Working around retail hours, school schedules, or after-hours installs.',
  },
];

export default function SecurityLaminateVsSecurityFilmPage() {
  return (
    <>
      <PageMeta title={PAGE_TITLE} description={PAGE_DESCRIPTION} />

      <header className="pt-32 pb-16 px-6 border-b border-slate-800 bg-slate-950">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-500 text-sm font-semibold">
            Clear-Armor Ambassador
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Security laminate vs security window film: what&apos;s the difference?
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
            Security laminate is a thick, optically clear protective layer applied to the glass you already have.
            Security window film is a thinner polyester film applied the same way. Both are retrofits that hold broken
            glass together to delay forced entry without replacing your windows. Laminate is the thicker option, and the
            right fit depends on your glass, your frames, and your risk. At Victa Security Solutions LLC, I evaluate
            buildings across Chicago, Illinois, Indiana, and Wisconsin to help you match the product to the opening.
          </p>
        </div>
      </header>

      <article className="bg-slate-950">
        <section className="py-16 px-6 border-b border-slate-800">
          <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">What is security laminate?</h2>
            <p className="text-slate-300 leading-relaxed">
              Clear-Armor defines security window laminate as &quot;a protective film applied to existing glass that holds
              the glass pane intact after impact.&quot; It sits in a heavier tier than standard commercial security film.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Clear-Armor LLC makes two forced-entry laminates I focus on: <strong className="text-slate-100">SL-15</strong>{' '}
              (15 mil, 420 psi break strength) and <strong className="text-slate-100">SL-31</strong> (31 mil, 1,100 psi
              break strength). Both transmit 87% of visible light and reject 99% of UV. Clear-Armor LLC manufactures and
              warrants the product; Victa Security Solutions LLC is an official Clear-Armor Ambassador in Chicago. Full
              specifications are on the{' '}
              <Link to="/clear-armor" className="text-amber-500 hover:text-amber-400 font-semibold">
                Clear-Armor page
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">What is security window film?</h2>
            <p className="text-slate-300 leading-relaxed">
              Security window film is a thinner polyester film, commonly 8 to 14 mil for commercial security use, applied
              to existing glass to hold broken glass together after impact. When it&apos;s attached to the frame, it can
              delay forced entry. It&apos;s a practical retrofit when shatter retention or lighter delay fits the risk.
              What matters is knowing the exact thickness and attachment method you&apos;re being quoted.
            </p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800">
          <div className="max-w-6xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Security laminate vs security film vs laminated glass</h2>
            <p className="text-slate-300 leading-relaxed">
              Putting both retrofit options beside factory laminated glass makes the differences clear:
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="bg-slate-900/80 border-b border-slate-800">
                    <th scope="col" className="px-4 py-3 font-semibold text-slate-200 w-[140px]" />
                    <th scope="col" className="px-4 py-3 font-semibold text-amber-500">
                      Security window film
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-amber-500">
                      Applied security laminate (Clear-Armor)
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-amber-500">
                      Laminated security glass
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label} className="border-b border-slate-800 last:border-0">
                      <th scope="row" className="px-4 py-4 font-semibold text-slate-200 align-top bg-slate-900/30">
                        {row.label}
                      </th>
                      <td className="px-4 py-4 text-slate-300 align-top">{row.film}</td>
                      <td className="px-4 py-4 text-slate-300 align-top">{row.laminate}</td>
                      <td className="px-4 py-4 text-slate-300 align-top">{row.laminatedGlass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-500">
              <em>Clear-Armor specifications are published by Clear-Armor LLC. Film figures vary by manufacturer.</em>
            </p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Which holds up better against forced entry?</h2>
            <p className="text-slate-300 leading-relaxed">
              There&apos;s no single public head-to-head test ranking every film against every laminate, so compare the
              exact products on your quotes by thickness, published strength, cited standards, and installation method.
            </p>
            <p className="text-slate-300 leading-relaxed">Clear-Armor LLC publishes these figures for its forced-entry laminates:</p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex gap-3">
                <ChevronRight className="text-amber-500 flex-shrink-0 mt-1" size={18} aria-hidden />
                <span>
                  <strong className="text-slate-100">SL-15 (15 mil):</strong> 420 psi break strength, 28,500 psi tensile, 8 psi
                  peel, 18% TSER, 87% VLT, 99% UV rejection. Listed testing: ANSI Z97.1, ASTM E84, BMAG Level 1, CPSC 16 CFR,
                  Hospital Safety Compliance, Impact EM356P4A, and ULC S332-93.
                </span>
              </li>
              <li className="flex gap-3">
                <ChevronRight className="text-amber-500 flex-shrink-0 mt-1" size={18} aria-hidden />
                <span>
                  <strong className="text-slate-100">SL-31 (31 mil):</strong> 1,100 psi break strength, 28,500 psi tensile, 9
                  psi peel, 18% TSER, 87% VLT, 99% UV rejection. Clear-Armor&apos;s 2026 spec sheet lists forced-entry and
                  security glazing testing under <strong className="text-slate-100">ASTM F3561</strong> and{' '}
                  <strong className="text-slate-100">ASTM F1233</strong> (third-party verified).
                </span>
              </li>
            </ul>
            <p className="text-slate-300 leading-relaxed">
              Performance depends on the whole system: your existing glass, your frames and hardware, and how the edges are
              installed. Rather than wet-glazing the entire perimeter, Clear-Armor utilizes a patented equation based on the
              window size that creates breach points on the glass. This proprietary breaching method allows for egress out of
              the facility, prevents the window frame from over-pressurizing to the point of failure, and provides a way for
              first responders to gain access to the facility through a Clear-Armor laminated window.
            </p>
            <p className="text-slate-300 leading-relaxed">
              When you&apos;re comparing quotes, ask for the exact product and mil thickness, the data sheet for the tested
              glass configuration, the edge installation method, and the written warranty.
            </p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800">
          <div className="max-w-6xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">What security laminate does, and what it doesn&apos;t</h2>
            <p className="text-slate-300 leading-relaxed">
              Clear-Armor&apos;s Limited Lifetime Warranty states plainly that its laminates{' '}
              <em>&quot;do not guarantee injury prevention or absolute protection against entry.&quot;</em>
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-lg border border-slate-800 bg-slate-900/50 space-y-4">
                <h3 className="text-xl font-semibold text-amber-500">What it does</h3>
                <ul className="space-y-3">
                  {whatItDoes.map((item) => (
                    <li key={item} className="flex gap-3 text-slate-300">
                      <ChevronRight className="text-amber-500 flex-shrink-0 mt-0.5" size={18} aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 rounded-lg border border-slate-800 bg-slate-900/50 space-y-4">
                <h3 className="text-xl font-semibold text-slate-200">What it doesn&apos;t do</h3>
                <ul className="space-y-3">
                  {whatItDoesNot.map((item, index) => (
                    <li key={index} className="flex gap-3 text-slate-300">
                      <ChevronRight className="text-amber-500 flex-shrink-0 mt-0.5" size={18} aria-hidden />
                      <span>{typeof item === 'string' ? item : item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Is security laminate the same as laminated glass?</h2>
            <p className="text-slate-300 leading-relaxed">
              No. Laminated glass is a factory-made replacement pane with an interlayer between sheets of glass, so it
              replaces the glass you have, and sometimes the frames too. Applied security laminate goes onto the windows,
              doors, and sidelites you already have. Laminated glass fits new builds or full replacements. Applied
              laminate is the retrofit path when your existing glass is sound.
            </p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800">
          <div className="max-w-6xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">How much does security laminate cost compared with security film?</h2>
            <p className="text-slate-300 leading-relaxed">
              Heavier materials typically cost more than standard commercial film, and I won&apos;t guess a square-foot
              range without seeing your glass. Cost depends on:
            </p>
            <ul className="grid md:grid-cols-2 gap-4">
              {costFactors.map((factor) => (
                <li
                  key={factor.title}
                  className="p-5 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-300"
                >
                  <p className="font-semibold text-slate-100 mb-1">{factor.title}</p>
                  <p className="text-sm leading-relaxed">{factor.body}</p>
                </li>
              ))}
            </ul>
            <p className="text-slate-300 leading-relaxed">An assessment lets you price only the openings that need it.</p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800 bg-slate-900/40">
          <div className="max-w-6xl mx-auto space-y-10">
            <h2 className="text-3xl font-bold">How I help you choose</h2>
            <p className="text-slate-300 leading-relaxed">
              At{' '}
              <Link to="/" className="text-amber-500 hover:text-amber-400 font-semibold">
                Victa Security Solutions LLC
              </Link>
              , I start with an assessment because not every pane needs the same product, and sometimes a lock or door frame
              needs attention first:
            </p>
            <ol className="space-y-8">
              {assessmentSteps.map((step, index) => (
                <li key={step.title} className="flex gap-6">
                  <div className="text-3xl font-bold text-amber-500/40 tabular-nums">{index + 1}</div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">
                      <span className="text-amber-500">{step.title}:</span>
                    </h3>
                    <p className="text-slate-300 leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="text-slate-300 leading-relaxed">
              Public agencies, municipalities, and general contractors can review subcontractor details on the{' '}
              <Link to="/government/capabilities" className="text-amber-500 hover:text-amber-400 font-semibold">
                Government Capabilities page
              </Link>
              . Client referrals are available upon request, as Clear-Armor keeps project work under NDA.
            </p>
          </div>
        </section>

        <section className="py-16 px-6 border-b border-slate-800">
          <div className="max-w-6xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold">Security laminate vs security film: FAQ</h2>
            <dl className="space-y-6">
              {SECURITY_LAMINATE_VS_FILM_FAQ.map((item) => (
                <div
                  key={item.question}
                  className="p-6 rounded-lg border border-slate-800 bg-slate-900/40 space-y-3"
                >
                  <dt className="text-lg font-semibold text-slate-100">{item.question}</dt>
                  <dd className="text-slate-300 leading-relaxed">
                    {item.question === 'Does security film or security laminate stop bullets?' ? (
                      <>
                        Standard security film and forced-entry laminates don&apos;t make ordinary glass bulletproof.
                        Bullet resistance depends on the glass and full assembly. Clear-Armor cites Intertek testing of its
                        BR laminate under NIJ Standard 0108.01 Type II-A (9mm on 1/4-inch glass) and Element U.S. Space
                        &amp; Defense testing under UL 752 Level 3 conditions (.44 Magnum on 1/2-inch glass). See the{' '}
                        <Link to="/clear-armor" className="text-amber-500 hover:text-amber-400 font-semibold">
                          Clear-Armor page
                        </Link>{' '}
                        for details.
                      </>
                    ) : (
                      item.answer
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-16 px-6 bg-amber-500/10 border-t border-amber-500/30">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Start with an assessment</h2>
            <p className="text-slate-300 text-lg">
              Let&apos;s look at your glass before you choose between security laminate and security film.
            </p>
            <Link
              to="/discovery"
              className="inline-flex items-center gap-2 px-8 py-3 bg-amber-500 text-slate-950 rounded-lg font-semibold hover:bg-amber-400 transition"
            >
              Schedule Free Assessment
              <ArrowRight size={20} aria-hidden />
            </Link>
            <ul className="text-slate-400 text-sm space-y-1 pt-4">
              <li>
                <strong className="text-slate-300">Email:</strong>{' '}
                <a href={`mailto:${VICTA_CONTACT.email}`} className="text-amber-500 hover:text-amber-400">
                  {VICTA_CONTACT.email}
                </a>
              </li>
              <li>
                <strong className="text-slate-300">Phone:</strong>{' '}
                <a href={`tel:${VICTA_CONTACT.phone.replace(/-/g, '')}`} className="text-amber-500 hover:text-amber-400">
                  {VICTA_CONTACT.phone}
                </a>
              </li>
              <li>
                <strong className="text-slate-300">Service area:</strong> Victa Security Solutions LLC, Chicago, IL,
                serving Illinois, Indiana, and Wisconsin
              </li>
            </ul>
          </div>
        </section>
      </article>
    </>
  );
}