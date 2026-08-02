'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, CalendarDays, Coffee, GlassWater, Instagram, MapPin,
  Menu, Music2, Phone, Sparkles, Star, Wifi, X, Martini,
  AirVent, Sun, Users, Facebook
} from 'lucide-react';
import { FormEvent, useState } from 'react';

const offers = [
  { icon: Martini, title: 'Signature Cocktaily', text: 'Originálne receptúry, prémiové suroviny a precízne servírovanie.' },
  { icon: Coffee, title: 'Výberová káva', text: 'Káva pripravená s dôrazom na chuť, arómu a každý detail.' },
  { icon: GlassWater, title: 'Domáce limonády', text: 'Svieže kombinácie ovocia, bylín a jemných domácich sirupov.' },
  { icon: Sparkles, title: 'Prémiové nápoje', text: 'Starostlivo zostavený výber alkoholických aj nealkoholických nápojov.' },
  { icon: Music2, title: 'Hudobné večery', text: 'Koncerty, DJ sety a kultúrne podujatia v jedinečnej atmosfére.' },
  { icon: Users, title: 'Pohodové posedenie', text: 'Miesto pre stretnutia s priateľmi, rodinou aj večerné oslavy.' }
];

const benefits = [
  [Martini, 'Profesionálni barmani'], [Star, 'Kvalitné drinky'], [Sparkles, 'Štýlový interiér'],
  [Wifi, 'Bezplatné Wi-Fi'], [AirVent, 'Klimatizácia'], [Sun, 'Letná terasa'],
  [Music2, 'Hudobné podujatia'], [CalendarDays, 'Rezervácie stolov']
] as const;

const gallery = [
  ['https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=85','Interiér baru'],
  ['https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85','Signature cocktail'],
  ['https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85','Káva a pohodlie'],
  ['https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=85','Večerná atmosféra'],
  ['https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85','Barový detail']
];

const reviews = [
  'Najlepší cocktail bar v okolí. Atmosféra je naozaj výnimočná.',
  'Výborná obsluha, krásny interiér a kvalitné drinky.',
  'Perfektné miesto na večerné posedenie s priateľmi.'
];

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="mx-auto max-w-3xl text-center">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[.35em] text-gold-400">{eyebrow}</p>
    <h2 className="font-display text-4xl font-semibold leading-none sm:text-6xl">{title}</h2>
    {text && <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">{text}</p>}
  </div>;
}

export default function SahaPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, .45], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, .25], [1, .25]);

  function submitReservation(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return <main className="overflow-hidden bg-noise">
    <motion.div className="fixed left-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" style={{ scaleX: scrollYProgress }} />

    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-2xl font-bold tracking-[.18em] gold-text">SAHA BAR</a>
        <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[.18em] text-white/70 md:flex">
          {['O nás','Ponuka','Galéria','Recenzie','Kontakt'].map((item, i) => <a key={item} href={['#onas','#ponuka','#galeria','#recenzie','#kontakt'][i]} className="transition hover:text-gold-300">{item}</a>)}
          <a href="#rezervacia" className="rounded-full border border-gold-400/70 px-5 py-3 text-gold-300 transition hover:bg-gold-400 hover:text-black">Rezervovať</a>
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Otvoriť menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      {menuOpen && <div className="border-t border-white/10 bg-black px-6 py-6 md:hidden">
        {['O nás','Ponuka','Galéria','Recenzie','Kontakt','Rezervácia'].map((item, i) => <a key={item} onClick={() => setMenuOpen(false)} className="block py-3 text-sm uppercase tracking-widest text-white/75" href={['#onas','#ponuka','#galeria','#recenzie','#kontakt','#rezervacia'][i]}>{item}</a>)}
      </div>}
    </header>

    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <motion.div style={{ y: heroY, opacity }} className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2000&q=90" alt="Luxusný interiér cocktail baru" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-black/40" />
      </motion.div>
      <div className="absolute right-[12%] top-[24%] h-64 w-64 rounded-full bg-gold-400/10 blur-3xl floating" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9 }} className="max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[.4em] text-gold-300">Zlaté Moravce · Cocktail bar · Est. 2020</p>
          <h1 className="font-display text-7xl font-semibold leading-[.82] sm:text-8xl lg:text-[9.5rem]">SAHA<br/><span className="gold-text">BAR</span></h1>
          <p className="mt-7 font-display text-2xl italic text-white/80 sm:text-3xl">Miesto, kde sa budete cítiť príjemne.</p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">Originálne koktaily, kvalitná káva, domáce limonády, hudobné večery a atmosféra, ktorá funguje cez deň aj po zotmení.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#rezervacia" className="group flex items-center gap-3 rounded-full bg-gold-400 px-7 py-4 text-sm font-bold text-black transition hover:scale-[1.03] hover:bg-gold-300">Rezervovať stôl <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></a>
            <a href="#ponuka" className="rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-bold backdrop-blur-md transition hover:border-gold-400 hover:text-gold-300">Zobraziť ponuku</a>
          </div>
        </motion.div>
      </div>
    </section>

    <div className="overflow-hidden border-y border-white/10 bg-gold-400 py-3 text-black">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-xs font-extrabold uppercase tracking-[.25em]">
        {[...Array(2)].flatMap(() => ['Signature Cocktaily','Výberová Káva','Domáce Limonády','Hudobné Večery','Letná Terasa','Zlaté Moravce']).map((x,i)=><span key={i}>{x} ✦</span>)}
      </div>
    </div>

    <section id="onas" className="px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="text-xs uppercase tracking-[.35em] text-gold-400">Náš príbeh</p>
          <h2 className="mt-5 font-display text-5xl leading-none sm:text-7xl">Moderný bar s lokálnou dušou.</h2>
          <p className="mt-7 leading-8 text-white/60">SAHA BAR vznikol v roku 2020 ako miesto, ktoré spája prémiové nápoje, pohodlie, kvalitný servis a živú kultúru. Cez deň ponúka pokojné posedenie pri káve, večer sa mení na elegantný priestor plný hudby, svetla a energie.</p>
          <div className="mt-9 grid grid-cols-3 gap-4">
            {[['2020','rok vzniku'],['4,6/5','hodnotenie'],['80+','recenzií']].map(([n,l])=><div key={l} className="glass rounded-2xl p-5 text-center"><div className="font-display text-3xl text-gold-300">{n}</div><div className="mt-1 text-[10px] uppercase tracking-widest text-white/45">{l}</div></div>)}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-white/10 shadow-glow">
          <Image src="https://images.unsplash.com/photo-1470337458703-46ad1756a1875?auto=format&fit=crop&w=1400&q=85" alt="Barový interiér" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
          <div className="absolute bottom-7 left-7 glass rounded-2xl p-5"><p className="font-display text-2xl">Day mood. Night energy.</p><p className="mt-1 text-xs text-white/55">Jedna adresa, dve atmosféry.</p></div>
        </motion.div>
      </div>
    </section>

    <section id="ponuka" className="border-y border-white/10 bg-white/[.025] px-5 py-28 sm:px-8 sm:py-36">
      <SectionTitle eyebrow="Naša ponuka" title="Chuť, detail a atmosféra." text="Každý nápoj a každý večer pripravujeme tak, aby pôsobil výnimočne, no stále prirodzene a príjemne." />
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((item, i) => <motion.article key={item.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} whileHover={{ y: -8 }} className="group glass rounded-[1.6rem] p-7 transition-shadow hover:shadow-glow">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-400/10 text-gold-300"><item.icon/></div>
          <h3 className="mt-6 font-display text-3xl">{item.title}</h3><p className="mt-3 text-sm leading-7 text-white/55">{item.text}</p>
        </motion.article>)}
      </div>
      <div className="mx-auto mt-10 max-w-7xl overflow-hidden rounded-[2rem] border border-gold-400/20 bg-gradient-to-r from-[#15100a] to-[#090909] p-8 sm:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_.75fr]">
          <div><p className="text-xs uppercase tracking-[.35em] text-gold-400">Špecialita mesiaca</p><h3 className="mt-4 font-display text-5xl gold-text sm:text-6xl">Tropical Gold</h3><p className="mt-5 max-w-xl leading-7 text-white/60">Exotický signature drink s jemným citrusovým profilom, tropickými tónmi a elegantným zlatým finišom.</p></div>
          <div className="relative h-72 overflow-hidden rounded-3xl"><Image src="https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=85" alt="Tropical Gold cocktail" fill className="object-cover"/></div>
        </div>
      </div>
    </section>

    <section className="px-5 py-28 sm:px-8 sm:py-36">
      <SectionTitle eyebrow="Prečo SAHA BAR" title="Detaily, ktoré tvoria zážitok." />
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4">
        {benefits.map(([Icon,label], i)=><motion.div key={label} initial={{ opacity:0, scale:.9 }} whileInView={{ opacity:1, scale:1 }} viewport={{once:true}} transition={{delay:i*.04}} className="glass rounded-2xl p-6 text-center"><Icon className="mx-auto text-gold-300"/><p className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/70">{label}</p></motion.div>)}
      </div>
    </section>

    <section id="galeria" className="border-y border-white/10 bg-white/[.025] px-5 py-28 sm:px-8 sm:py-36">
      <SectionTitle eyebrow="Galéria" title="Atmosféra, ktorú treba zažiť." />
      <div className="mx-auto mt-14 grid max-w-7xl auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {gallery.map(([src,alt],i)=><motion.div key={src} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className={`group relative overflow-hidden rounded-3xl ${i===0?'sm:row-span-2 lg:col-span-2':''} ${i===3?'lg:col-span-2':''}`}>
          <Image src={src} alt={alt} fill className="object-cover transition duration-700 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/><p className="absolute bottom-5 left-5 text-sm font-semibold">{alt}</p>
        </motion.div>)}
      </div>
    </section>

    <section id="recenzie" className="px-5 py-28 sm:px-8 sm:py-36">
      <SectionTitle eyebrow="Recenzie" title="Hostia hovoria za nás." />
      <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">
        {reviews.map((r,i)=><motion.blockquote key={r} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="glass rounded-3xl p-7"><div className="flex gap-1 text-gold-300">{[0,1,2,3,4].map(x=><Star key={x} className="h-4 w-4 fill-current"/>)}</div><p className="mt-5 font-display text-2xl leading-snug">„{r}“</p><p className="mt-6 text-xs uppercase tracking-widest text-white/40">Overený hosť</p></motion.blockquote>)}
      </div>
    </section>

    <section id="rezervacia" className="border-y border-white/10 bg-[radial-gradient(circle_at_center,rgba(215,180,95,.1),transparent_55%)] px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-5xl glass rounded-[2rem] p-6 sm:p-12">
        <SectionTitle eyebrow="Rezervácie" title="Váš stôl čaká." text="Vyplňte formulár a tím SAHA BAR vás bude kontaktovať pre potvrdenie rezervácie." />
        {sent ? <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-gold-400/30 bg-gold-400/10 p-8 text-center"><Sparkles className="mx-auto text-gold-300"/><h3 className="mt-4 font-display text-3xl">Ďakujeme.</h3><p className="mt-2 text-sm text-white/60">Rezervačný formulár bol odoslaný v ukážkovom režime.</p></div> :
        <form onSubmit={submitReservation} className="mt-12 grid gap-4 sm:grid-cols-2">
          {['Meno','Telefón','Email'].map((x,i)=><input key={x} required={i<2} type={i===2?'email':'text'} placeholder={x} className="rounded-xl border border-white/10 bg-black/35 px-5 py-4 outline-none transition placeholder:text-white/35 focus:border-gold-400"/>)}
          <input required type="date" aria-label="Dátum" className="rounded-xl border border-white/10 bg-black/35 px-5 py-4 outline-none focus:border-gold-400"/>
          <input required type="time" aria-label="Čas" className="rounded-xl border border-white/10 bg-black/35 px-5 py-4 outline-none focus:border-gold-400"/>
          <input required type="number" min="1" max="30" placeholder="Počet osôb" className="rounded-xl border border-white/10 bg-black/35 px-5 py-4 outline-none focus:border-gold-400"/>
          <textarea placeholder="Poznámka" rows={4} className="rounded-xl border border-white/10 bg-black/35 px-5 py-4 outline-none placeholder:text-white/35 focus:border-gold-400 sm:col-span-2"/>
          <button className="flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-6 py-4 font-bold text-black transition hover:bg-gold-300 sm:col-span-2">Odoslať rezerváciu <ArrowRight className="h-4 w-4"/></button>
        </form>}
      </div>
    </section>

    <section id="kontakt" className="px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="text-xs uppercase tracking-[.35em] text-gold-400">Kontakt</p><h2 className="mt-5 font-display text-6xl">Nájdete nás v srdci mesta.</h2>
          <div className="mt-10 space-y-5 text-sm text-white/65">
            <p className="flex gap-4"><MapPin className="text-gold-300"/>Župná 16, 953 01 Zlaté Moravce</p>
            <a href="tel:+421376424111" className="flex gap-4 hover:text-gold-300"><Phone className="text-gold-300"/>+421 37 642 4111</a>
            <a href="https://saha.bar" className="flex gap-4 hover:text-gold-300"><ArrowRight className="text-gold-300"/>saha.bar</a>
          </div>
          <div className="mt-10 border-t border-white/10 pt-7 text-sm leading-7 text-white/55"><p>Po – Št: 08:00 – 22:00</p><p>Pi – So: 08:00 – 04:00</p><p>Ne: 12:00 – 22:00</p></div>
        </div>
        <div className="min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10"><iframe title="Mapa SAHA BAR" src="https://www.google.com/maps?q=%C5%BDupn%C3%A1%2016%2C%20Zlat%C3%A9%20Moravce&output=embed" width="100%" height="100%" loading="lazy" style={{border:0,minHeight:460}} referrerPolicy="no-referrer-when-downgrade"/></div>
      </div>
    </section>

    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left"><div><div className="font-display text-3xl font-bold tracking-widest gold-text">SAHA BAR</div><p className="mt-1 text-xs text-white/35">© 2026 SAHA BAR. Všetky práva vyhradené.</p></div><div className="flex gap-3"><a className="glass rounded-full p-3 hover:text-gold-300" href="#" aria-label="Facebook"><Facebook className="h-4 w-4"/></a><a className="glass rounded-full p-3 hover:text-gold-300" href="#" aria-label="Instagram"><Instagram className="h-4 w-4"/></a><a className="glass rounded-full p-3 text-xs font-bold hover:text-gold-300" href="#" aria-label="TikTok">TT</a></div></div>
    </footer>
  </main>;
}
