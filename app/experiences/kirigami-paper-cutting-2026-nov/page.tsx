import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowDown, ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, Gift, Lightbulb, MapPin, Scissors, ShieldCheck, Sparkles, Ticket, WandSparkles, CircleHelp, UsersRound, PackageCheck, UtensilsCrossed, CreditCard, RefreshCcw } from "lucide-react";
import KirigamiEnquiryForm from "./KirigamiEnquiryForm";
import SemanticIcon from "../../components/SemanticIcon";
import { archivedExperienceHref, pastExperiencesPath } from "../../data/archiveExperiences";
import { hasExperienceEnded, kirigamiTermsHref, kirigamiWorkshop } from "../../data/scheduledExperiences";

const base = "/images/events/kirigami";
export async function generateMetadata(): Promise<Metadata> {
  await connection();
  return {
    title: "Kirigami Paper Cutting Workshop | 14 November | KultureKatta",
    description: kirigamiWorkshop.description,
    alternates: {
      canonical: hasExperienceEnded(kirigamiWorkshop)
        ? archivedExperienceHref(kirigamiWorkshop.archiveSlug)
        : kirigamiWorkshop.href,
    },
    openGraph: { title: "A Little Paper. A Lot of Magic. | Kirigami at KultureKatta", description: kirigamiWorkshop.description, images: [`${base}/lantern-village.jpg`] },
  };
}
const inclusions = ["Cutting mat", "Precision cutter", "4 printed paper-cut design sheets", "Circular base sheet", "LED light", "Art De Papier gift kit", "₹250 QALA food coupon"];
const eventData = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: kirigamiWorkshop.title,
  description: kirigamiWorkshop.description,
  startDate: kirigamiWorkshop.startsAt,
  endDate: kirigamiWorkshop.endsAt,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: ["https://kulturekatta.com/images/events/kirigami/lantern-village.jpg"],
  location: {
    "@type": "Place",
    name: "QALA Café & Co-works",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Geras Emerald City Rd, Lalit Estate, Baner",
      addressLocality: "Pune",
      postalCode: "411069",
      addressCountry: "IN",
    },
  },
  organizer: { "@type": "Organization", name: "KultureKatta", url: "https://kulturekatta.com" },
  performer: { "@type": "Person", name: "Shruti Amritkar" },
};

const bookingOffer = {
  "@type": "Offer",
  price: "1750",
  priceCurrency: "INR",
  url: `https://kulturekatta.com${kirigamiWorkshop.href}#booking`,
  availability: "https://schema.org/LimitedAvailability",
};
export default async function KirigamiWorkshopPage() {
  await connection();
  const hasEnded = hasExperienceEnded(kirigamiWorkshop);
  const structuredData = hasEnded
    ? eventData
    : { ...eventData, eventStatus: "https://schema.org/EventScheduled", offers: bookingOffer };

  return <div className="kuka-experiences-surface kuka-kirigami-page min-h-screen overflow-x-clip bg-[var(--kk-background)] text-[var(--kk-text)]">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}} />
  <section className="relative isolate overflow-hidden bg-[#231B1A] text-white"><div className="absolute -right-28 top-0 h-[500px] w-[500px] rounded-full bg-[#BE8439]/15 blur-3xl"/><div className="mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:grid-cols-[1.01fr_.99fr] lg:items-center lg:gap-14 lg:py-20">
    <div className="relative z-10"><div className="mb-6"><SemanticIcon icon="✂️" label="Paper" size="section" /></div><Link
        href={hasEnded ? pastExperiencesPath : "/experiences/upcoming"}
        className="inline-flex items-center gap-2 text-sm text-[#EBD4B2] underline-offset-4 hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        {hasEnded ? "Past Experiences" : "All upcoming experiences"}
      </Link><p className="mt-6 flex w-fit max-w-full flex-wrap items-center gap-2 rounded-full border border-[#D5A46D]/45 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-[#EFC28B]"><Sparkles size={15} aria-hidden="true"/> KultureKatta × Art_de_papier · At QALA</p><h1 className="mt-7 font-serif text-[clamp(3.3rem,6.6vw,6.2rem)] leading-[.99] tracking-[-.045em]">A little paper.<br/><span className="italic text-[#F0BC76]">A lot of magic.</span></h1><p className="mt-7 max-w-xl text-lg leading-8 text-[#F4E8DC]/80"><span className="block">Cut. Fold. Create. Illuminate.</span><span className="mt-2 block">See how paper cutting and folding can bring an illuminated miniature world to life.</span></p>
    <div className="mt-8 grid gap-3 text-[#F8EDE0] sm:grid-cols-2"><p className="flex items-center gap-2"><CalendarDays size={18} className="text-[#EBC18B]" aria-hidden="true"/> Saturday, 14 November 2026</p><p className="flex items-center gap-2"><Clock3 size={18} className="text-[#EBC18B]" aria-hidden="true"/> 10 AM–12 noon</p><p className="flex items-center gap-2"><MapPin size={18} className="text-[#EBC18B]" aria-hidden="true"/> QALA, Baner, Pune</p><p className="flex items-center gap-2"><Ticket size={18} className="text-[#EBC18B]" aria-hidden="true"/> {hasEnded ? "Original price: ₹1,750 / person" : "₹1,750 / person"}</p></div>
    {hasEnded ? (
      <div id="booking" className="mt-9 flex scroll-mt-24 flex-col items-start gap-4">
        <p className="font-semibold text-[#F8EDE0]">This experience has ended.</p>
        <Link href={archivedExperienceHref(kirigamiWorkshop.archiveSlug)} className="text-sm text-[#EBD4B2] underline underline-offset-4">
          Read the archive recap
        </Link>
        <Link
          href="/private-experiences"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F2C17F] px-7 font-bold text-[#34251C] transition hover:bg-[#F8D6A5]"
        >
          Plan a similar experience <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link href="/experiences/upcoming" className="text-sm text-[#EBD4B2] underline underline-offset-4">
          See upcoming experiences
        </Link>
      </div>
    ) : (
      <div className="mt-9 flex flex-col items-start gap-4">
        <a href="#booking" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F2C17F] px-7 font-bold text-[#34251C] transition hover:bg-[#F8D6A5]">
          Enquire about a seat <ArrowDown size={17} aria-hidden="true" />
        </a>
        <span className="block text-sm text-[#F1DECB]/75">Ages 12+ · Prior experience not needed</span>
      </div>
    )}
    </div>
    <div className="relative mx-auto w-full max-w-[560px] pb-6 pl-5"><div className="relative aspect-[4/4.6] overflow-hidden rounded-[46%_46%_2rem_2rem] border-[7px] border-white/10 shadow-[0_30px_95px_rgba(0,0,0,.4)]"><Image src={`${base}/lantern-village.jpg`} alt="An illuminated paper lantern with cut-out silhouettes of a winter village" fill priority sizes="(max-width:1024px) 90vw, 560px" className="object-cover" /></div><div className="absolute -bottom-1 -left-1 rotate-[-7deg] rounded-2xl bg-[#F4D6A2] px-5 py-3 font-serif text-2xl italic text-[#4A3122] shadow-xl">Made by hand ✦</div></div>
  </div></section>
  <section className="px-6 py-18 sm:px-10 sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center"><div><div className="mb-5"><SemanticIcon icon="🎨" label="Hands-On Workshops" size="section" /></div><p className="kk-section-label">The experience</p><h2 className="kk-section-heading mt-5 whitespace-normal"><span className="block">From ordinary paper to</span><span className="block italic text-[#9A613B]">extraordinary detail.</span></h2><p className="kk-body mt-6">Kirigami combines the delicacy of paper cutting with the delight of folding and shaping. Explore patterns, work with precision tools and discover how light brings paper silhouettes to life.</p><p className="kk-body mt-5">A screen-light creative morning for curious minds and creative hands. You don&apos;t need to be an artist; you do need to be able to use a cutter independently.</p></div><div className="grid grid-cols-2 gap-3 sm:gap-5"><div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[2rem]"><Image src={`${base}/lantern-collection.jpg`} alt="Several examples of glowing Kirigami paper artworks" fill sizes="(max-width:1024px) 100vw, 660px" className="object-cover"/></div><div className="relative aspect-[5/4] overflow-hidden rounded-3xl"><Image src={`${base}/lantern-forest.jpg`} alt="Forest-inspired illuminated cut-paper lantern example" fill sizes="300px" className="object-cover"/></div><div className="relative aspect-[5/4] overflow-hidden rounded-3xl"><Image src={`${base}/lantern-sleigh.jpg`} alt="Sleigh-inspired illuminated paper-art example" fill sizes="300px" className="object-cover"/></div><p className="col-span-2 mt-1 max-w-[660px] text-sm leading-6 text-[#786658]">These photos show examples of the artist’s paper lantern designs.</p></div></div></section>
  <section className="bg-[#EFE3D3] px-6 py-18 sm:px-10 sm:py-24" aria-labelledby="kirigami-inclusions-title">
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-5 flex justify-center"><SemanticIcon icon="📋" label="Includes" size="section" /></div>
        <p className="kk-section-label">Everything is taken care of</p>
        <h2 id="kirigami-inclusions-title" className="kk-section-heading mt-5">Your little kit of <span className="italic">possibilities.</span></h2>
        <p className="kk-body mt-6">{hasEnded ? "Workshop registration included these materials and a take-home kit." : "Everything below is included in your workshop registration, with materials to take home."}</p>
      </div>
      <ul className="mx-auto mt-9 grid max-w-[1100px] grid-cols-1 justify-center gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {inclusions.map((item,index)=><li key={item} className={`flex min-h-[106px] items-start gap-3 rounded-2xl border border-[#E4D4C0] bg-[#FFFBF5] p-5 shadow-sm ${index===4 ? "lg:col-start-1 lg:translate-x-[calc(50%+0.375rem)]" : index===5 || index===6 ? "lg:translate-x-[calc(50%+0.375rem)]" : ""}`}>
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F0DCC3] text-[#965F37]">{index===6?<Gift size={19} aria-hidden="true"/>:index===4?<Lightbulb size={19} aria-hidden="true"/>:<Check size={19} aria-hidden="true"/>}</span>
          <span className="pt-2 font-semibold leading-6">{item}</span>
        </li>)}
      </ul>
      <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-[#DCC7AE] bg-[#FFF9F0] p-5 text-center sm:p-7">
        <span className="rounded-xl bg-[#F0DCC3] p-3 text-[#8A5130]"><Sparkles size={26} aria-hidden="true"/></span>
        <div><h3 className="kk-card-title">Your finished piece</h3><p className="mx-auto mt-2 max-w-4xl leading-7 text-[#705C4E]">A handcrafted illuminated paper artwork to take home, created using the supplied designs, circular base and LED light. The exact result will reflect your own cutting and assembly.</p></div>
      </div>
    </div>
  </section>
  <section className="px-6 py-18 sm:px-10 sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[300px_1fr] lg:items-center"><div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-[2rem] bg-[#E7D5C0]"><Image src={`${base}/shruti.jpg`} alt="Portrait of artist Shruti Amritkar" fill sizes="300px" className="object-cover"/></div><div><div className="mb-5"><SemanticIcon icon="🎭" label="Artists" size="section" /></div><p className="kk-section-label">Your guide into the world of paper</p><h2 className="kk-section-heading mt-5">Meet Shruti Amritkar.</h2><p className="kk-body mt-6 max-w-3xl">An architect and product designer by profession, Shruti turned her fascination with paper cutting into Art_de_papier in 2019. She brings her eye for detail and love of handmade work to approachable, artist-led sessions.</p><div className="mt-6 flex flex-wrap gap-3"><span className="rounded-full border border-[#D7C5B1] px-4 py-2 text-sm">Architecture + design</span><span className="rounded-full border border-[#D7C5B1] px-4 py-2 text-sm">Founder, Art_de_papier</span><span className="rounded-full border border-[#D7C5B1] px-4 py-2 text-sm">Hands-on learning</span></div></div></div></section>
  <section className="bg-[#30231E] px-6 py-16 text-[#FFF7EC] sm:px-10"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3"><div className="lg:col-span-1"><div className="mb-5"><SemanticIcon icon="🛡️" label="Privacy and consent" size="section" /></div><p className="kk-section-label !text-[#ECC38B]">Good to know</p><h2 className="kk-section-heading mt-5 !text-[#FFF7EC]">Small details.<span className="block italic text-[#F0BC76]">Big difference.</span></h2></div><div className="grid gap-5 sm:grid-cols-2 lg:col-span-2"><div className="rounded-2xl border border-white/15 bg-white/5 p-6"><span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0DCC3] text-[#8A5130]"><ShieldCheck size={25} aria-hidden="true"/></span><h3 className="mt-4 text-lg font-semibold">Ages 12 and above</h3><p className="mt-2 leading-7 text-white/75">All participants must be able to use a precision paper cutter safely and independently.</p></div><div className="rounded-2xl border border-white/15 bg-white/5 p-6"><span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0DCC3] text-[#8A5130]"><WandSparkles size={25} aria-hidden="true"/></span><h3 className="mt-4 text-lg font-semibold">First-timers welcome</h3><p className="mt-2 leading-7 text-white/75">Previous Kirigami experience is not required. The artist will guide you through the session.</p></div></div></div></section>
  {!hasEnded && (
  <section className="bg-[#FBF7EF] px-6 py-16 sm:px-10 sm:py-20" aria-labelledby="kirigami-faq-title"><div className="mx-auto max-w-7xl"><div className="text-center"><div className="mb-5 flex justify-center"><SemanticIcon icon="❓" label="Ask us anything" size="section" /></div><p className="kk-section-label">Before you join</p><h2 id="kirigami-faq-title" className="kk-section-heading mt-5">Frequently asked questions.</h2></div><div className="mt-9 grid gap-4 md:grid-cols-2">{[
    ["Do I need previous experience?", "No. Beginners are welcome, provided they can handle the cutter independently."],
    ["Who can attend?", "Participants must be 12 or older and able to use a precision paper cutter safely without assistance."],
    ["What do I take home?", "Your finished illuminated artwork, cutting mat, cutter, four printed design sheets, circular base sheet, LED light and Art De Papier gift kit."],
    ["Is food included?", "Your ₹1,750 workshop fee includes a ₹250 QALA food coupon."],
    ["Is my seat booked after I enquire?", "No. An enquiry is not a booking. We will confirm availability and share Google Pay payment instructions. Only a verified payment can result in a confirmed booking."],
    ["Can I cancel or transfer a booking?", "Customer cancellations are non-refundable. Transfers to another person or an eligible experience can be requested, subject to availability and the event-specific terms."],
  ].map(([q,a], index)=>{const FaqIcon = [CircleHelp, UsersRound, PackageCheck, UtensilsCrossed, CreditCard, RefreshCcw][index]; return <div key={q} className="rounded-2xl border border-[#E5D6C6] bg-white px-6 py-5"><span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0DCC3] text-[#8A5130]"><FaqIcon size={25} aria-hidden="true"/></span><h3 className="kk-card-title">{q}</h3><p className="mt-2 leading-7 text-[#6F5B4E]">{a}</p></div>})}</div><p className="mt-6 text-sm leading-6 text-[#756254]">Please read the event-specific terms before booking. Participation requires safe independent cutter handling; an enquiry does not reserve a seat.</p></div></section>
  )}
  <section className="bg-[#F2E8DB] px-6 py-14 sm:px-10" aria-labelledby="terms-intro-title"><div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><div className="mb-5"><SemanticIcon icon="📜" label="Terms and website conditions" size="section" /></div><p className="kk-section-label">Workshop information</p><h2 id="terms-intro-title" className="kk-section-heading mt-5">Workshop terms</h2><p className="mt-3 max-w-2xl leading-7 text-[#6F5B4E]">This workshop’s terms cover cancellation, transfers, rescheduling, photography, privacy, and safety.</p></div><Link href={kirigamiTermsHref} target="_blank" rel="noopener noreferrer" className="kk-button-dark shrink-0 gap-2">Read workshop terms <ArrowRight size={18} aria-hidden="true"/></Link></div></section>
  {!hasEnded && (
  <section id="booking" className="scroll-mt-20 px-6 py-18 sm:px-10 sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.78fr_1.22fr] lg:items-start"><div><div className="mb-5"><SemanticIcon icon="📝" label="inquiry form" size="section" /></div><p className="kk-section-label">A little creative time, just for you</p><h2 className="kk-section-heading mt-5">Save yourself a <span className="italic text-[#9D633B]">little creative time.</span></h2><p className="mt-5 leading-8 text-[#6F5B4E]">Saturday, 14 November 2026 · 10 AM–12 noon<br/>QALA Café & Co-works, Baner, Pune</p><p className="mt-6 font-serif text-4xl">₹1,750 <span className="font-sans text-base font-normal text-[#78695C]">per person</span></p><p className="mt-5 rounded-2xl bg-[#F1E4D4] p-5 text-sm leading-6 text-[#655044]">We&apos;re currently collecting registration enquiries while Google Pay QR payment and manual verification are being set up. An enquiry is not a confirmed booking. Planned capacity: up to 30, pending final confirmation.</p></div><div className="rounded-[2rem] border border-[#E6D7C6] bg-white p-6 shadow-[0_20px_70px_rgba(78,45,29,.09)] sm:p-9"><div className="flex items-center gap-3"><span className="rounded-xl bg-[#F6E4CC] p-3 text-[#976039]"><Scissors size={23} aria-hidden="true"/></span><div><h3 className="kk-card-title">Enquire about a seat</h3><p className="mt-1 text-sm text-[#79695B]">Tell us who&apos;s coming; we&apos;ll follow up with availability and payment details.</p></div></div><KirigamiEnquiryForm /></div></div></section>
  )}
  <section className="bg-[#EFE3D3] px-6 py-16 sm:px-10"><div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-[1fr_auto] sm:items-center"><div><div className="mb-5"><SemanticIcon icon="📍" label="Context" size="section" /></div><p className="kk-section-label">The meeting place</p><h2 className="kk-section-heading mt-5">QALA Café & Co-works</h2><p className="mt-3 leading-7 text-[#705C4E]">Geras Emerald City Rd, Lalit Estate, Baner, Pune 411069</p></div><a href="https://maps.app.goo.gl/7VFVr4u1FQmi1AJA6" target="_blank" rel="noopener noreferrer" className="kk-button-dark w-fit gap-2"><MapPin size={18} aria-hidden="true"/> Get directions <ArrowRight size={17} aria-hidden="true"/></a></div></section>
  {!hasEnded && (
  <div className="flex items-center justify-between gap-3 border-t border-[#E8D7BC] bg-[#FFF9EE] px-4 py-3 shadow-[0_-8px_35px_rgba(30,20,10,.12)] md:hidden"><div><span className="block text-xs text-[#755F51]">Kirigami · 14 Nov</span><span className="font-bold">₹1,750</span></div><a href="#booking" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#342720] px-5 text-sm font-semibold text-white">Enquire now <ArrowRight size={16} aria-hidden="true"/></a></div>
  )}
</div> }


