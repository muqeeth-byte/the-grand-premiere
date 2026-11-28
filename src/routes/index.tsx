import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarDays, Clock3, Heart, MapPin, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import theatre from "@/assets/gallery-2.jpg";
import { Button } from "@/components/ui/button";
import { Curtain } from "@/components/Curtain";
import { Countdown } from "@/components/Countdown";
import { MusicToggle } from "@/components/MusicToggle";

const venueQuery = "Laxmi Gardens, Hyderabad";
const prayerQuery = "Masjid-e-Firdous, Hyderabad";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Azka & Sumair — Wedding Invitation · 13 December 2026" },
      {
        name: "description",
        content:
          "Celebrate the wedding of Azka and Sumair on 13 December 2026. Maghrib prayers at Masjid-e-Firdous, followed by the Nikah at Laxmi Gardens, Hyderabad.",
      },
      { property: "og:title", content: "Azka & Sumair — Wedding Invitation" },
      {
        property: "og:description",
        content: "13 December 2026 · Maghrib at 6:00 PM · Laxmi Gardens, Hyderabad",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function Divider() {
  return (
    <div className="my-6 flex items-center justify-center gap-4 text-primary/75" aria-hidden="true">
      <span className="h-px w-14 bg-primary/45" />
      <Sparkles className="h-4 w-4" />
      <span className="h-px w-14 bg-primary/45" />
    </div>
  );
}

function Invitation() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const timer = window.setTimeout(() => setRevealed(true), 2200);
    return () => window.clearTimeout(timer);
  }, [opened]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Curtain open={opened} />
      <MusicToggle autoplayWhen={opened} />

      {!opened && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
          >
            <Button
              type="button"
              onClick={() => setOpened(true)}
              variant="outline"
              className="h-auto min-h-12 rounded-none border-primary/75 bg-background/75 px-7 py-4 font-display text-xs uppercase text-primary shadow-stage backdrop-blur-sm hover:bg-primary hover:text-primary-foreground sm:px-10 sm:text-sm"
            >
              Raise the Curtain
            </Button>
          </motion.div>
        </div>
      )}

      <section className="stage-scene relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center sm:min-h-[92svh] sm:px-8">
        <img src={theatre} alt="" aria-hidden="true" className="stage-image absolute inset-0 h-full w-full object-cover" />
        <div className="stage-wash absolute inset-0" aria-hidden="true" />
        <div className="stage-light absolute inset-0" aria-hidden="true" />
        <div className="stage-frame absolute inset-3 sm:inset-6" aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
          transition={{ duration: 1.1 }}
          className="relative z-10 mx-auto w-full max-w-4xl"
        >
          <p dir="rtl" lang="ar" className="mb-2 font-arabic text-3xl text-primary sm:text-4xl">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْم
          </p>
          <p className="font-display text-[10px] uppercase text-foreground/90 sm:text-xs">
            In the Name of Allah, the Most Gracious, the Most Merciful
          </p>

          <Divider />

          <p className="mx-auto max-w-2xl font-body text-lg italic leading-relaxed text-foreground sm:text-xl">
            With gratitude to Almighty Allah SWT, we seek your gracious presence and valuable
            blessings on the joyful occasion of the marriage of our beloved daughter
          </p>

          <div className="py-4 sm:py-5 md:flex md:items-center md:justify-center md:gap-5">
            <h1 className="font-script text-7xl leading-none text-primary sm:text-8xl md:text-8xl">
              Azka
            </h1>
            <div className="my-1 flex items-center justify-center gap-3 text-primary" aria-hidden="true">
              <span className="h-px w-10 bg-primary/60" />
              <Heart className="h-4 w-4 animate-shimmer" />
              <span className="font-display text-sm">&amp;</span>
              <Heart className="h-4 w-4 animate-shimmer" />
              <span className="h-px w-10 bg-primary/60" />
            </div>
            <p className="font-script text-7xl leading-none text-primary sm:text-8xl md:text-8xl">
              Sumair
            </p>
          </div>

          <p className="font-body text-lg text-foreground/90 sm:text-xl">
            Your presence will be a privilege and your prayers would be an asset for us
          </p>
          <p className="mt-3 font-display text-xs uppercase text-primary sm:text-sm">
            MRS &amp; MR ABDUL MAJEED
          </p>
          <p className="mt-4 font-body text-lg italic text-foreground/85 sm:text-xl">
            Together with our family and loved ones, we look forward to welcoming you.
          </p>
          <p className="mt-5 font-display text-xs uppercase text-primary sm:text-sm">
            13 December 2026
          </p>

          <div className="mx-auto mt-9 w-full max-w-2xl">
            <p className="mb-4 font-display text-[10px] uppercase text-primary sm:text-xs">
              Maghrib prayers begin in
            </p>
            <Countdown />
          </div>
        </motion.div>
      </section>

      <section className="event-section relative px-5 py-20 sm:px-8 sm:py-24" aria-labelledby="wedding-title">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-display text-xs uppercase text-primary">The celebration</p>
          <h2 id="wedding-title" className="mt-3 font-display text-3xl text-primary sm:text-5xl">
            Wedding Ceremony
          </h2>
          <Divider />

          <div className="grid border-y border-primary/25 sm:grid-cols-3">
            <EventDetail icon={<CalendarDays />} label="Date" value="13 December 2026" />
            <EventDetail icon={<Clock3 />} label="Maghrib Jamat" value="6:00 PM" />
            <EventDetail icon={<MapPin />} label="Venue" value="Laxmi Gardens" />
          </div>

          <div className="mx-auto mt-8 max-w-3xl border-l-2 border-primary/70 bg-secondary/75 px-5 py-5 text-left sm:px-8">
            <p className="font-display text-sm text-primary sm:text-base">
              Maghrib prayers in Jamat at Masjid-e-Firdous · 6:00 PM
            </p>
            <p className="mt-2 font-body text-lg italic text-foreground/90 sm:text-xl">
              Majlis-e-Nikah after Maghrib
            </p>
          </div>

          <p className="mt-8 font-body text-lg italic text-foreground/90 sm:text-xl">
            Laxmi Gardens · Hyderabad
          </p>

          <div className="stage-map-frame mt-8 overflow-hidden">
            <iframe
              title="Laxmi Gardens in Hyderabad"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(venueQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="360"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full border-0 sm:h-80"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline" className="h-auto min-h-10 rounded-none border-primary/55 bg-background/60 px-5 py-3 text-xs uppercase text-primary hover:bg-primary hover:text-primary-foreground">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venueQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin aria-hidden="true" /> Laxmi Gardens directions
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-10 rounded-none border-primary/55 bg-background/60 px-5 py-3 text-xs uppercase text-primary hover:bg-primary hover:text-primary-foreground">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(prayerQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin aria-hidden="true" /> Masjid-e-Firdous directions
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative px-5 py-20 text-center sm:px-8 sm:py-24" aria-labelledby="blessing-title">
        <div className="mx-auto max-w-3xl">
          <p className="font-display text-xs uppercase text-primary">A prayer</p>
          <h2 id="blessing-title" className="sr-only">A blessing for the couple</h2>
          <Divider />
          <p className="font-body text-xl italic text-foreground/90 sm:text-2xl">
            May Allah bless and guide the would-be couple to the best of
          </p>
          <p className="mt-4 font-display text-sm uppercase leading-relaxed text-primary sm:text-base">
            Companionship · Love · Understanding · Happiness · Prosperity · Success
          </p>
          <p className="mt-5 font-script text-5xl text-primary">Aameen</p>
        </div>
      </section>

      <footer className="border-t border-primary/20 px-5 pb-10 pt-12 text-center sm:px-8">
        <Divider />
        <p className="font-script text-5xl text-primary sm:text-6xl">Azka &amp; Sumair</p>
        <p className="mt-3 font-display text-xs uppercase text-foreground/65">13 December 2026</p>
      </footer>
    </main>
  );
}

function EventDetail({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <article className="px-3 py-7 sm:px-6 sm:py-9">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-primary/50 text-primary">
        {icon}
      </div>
      <p className="mt-3 font-display text-[10px] uppercase text-foreground/65">{label}</p>
      <p className="mt-2 font-display text-base text-primary sm:text-lg">{value}</p>
    </article>
  );
}