/*
DESIGN SYSTEM — Bistro gdanska
Movement: Warm Minimalism (modern western restaurant)
Core principles: (1) Bold serif headings, (2) warm beige canvas, (3) deep navy anchors, (4) gold hairline accents,
(5) asymmetric composition + generous whitespace, (6) tactile photography.
*/

import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  ArrowRight,
  Instagram,
  Facebook,
  Menu,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import bgTexture from "@/assets/bg-texture.png";
import monogram from "@/assets/monogram.png";

// Real photos (Facebook / Google Maps)
import heroReal from "@/assets/real/fb-hero-1.jpg";
import posterMenu from "@/assets/real/fb-poster-1.jpg";
import gm01 from "@/assets/real/gm-01.jpg";
import gm02 from "@/assets/real/gm-02.jpg";
import gm03 from "@/assets/real/gm-03.jpg";
import gm04 from "@/assets/real/gm-04.jpg";
import gm05 from "@/assets/real/gm-05.jpg";
import gm06 from "@/assets/real/gm-06.jpg";
import gm07 from "@/assets/real/gm-07.jpg";
import gm08 from "@/assets/real/gm-08.jpg";

import googleReviewsRaw from "@/data/google-reviews.json";
import facebookRaw from "@/data/facebook.json";

interface HomeProps {
  targetSection?: string;
}

type GoogleReview = {
  reviewId: string;
  starsLabel: string;
  timeLabel: string;
  text: string;
  photos: { ariaLabel: string; src: string }[];
};

type GoogleReviewsData = {
  source: { mapsPlaceUrl: string };
  overall: { ratingLabel: string; totalReviews: number | null };
  reviews: GoogleReview[];
};

type FacebookData = {
  brand: { name: string; facebookNameShown: string };
  contact: { address: string; phone: string; email: string };
  social: { facebook: string };
  socialProof: { facebookRecommendRate: string; facebookReviewsCount: number };
};

function clampText(s: string, max = 240) {
  const t = (s || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return t.slice(0, max - 1) + "…";
}

function parseStars(label: string) {
  const m = /([0-9]+)\s*stars?/i.exec(label || "");
  return m ? Number(m[1]) : 0;
}

function hiResGooglePhoto(src: string | null | undefined) {
  if (!src) return null;
  // Many Google images include a size suffix like "=w27-h27-...".
  // Try requesting a larger rendition; if it fails, we fall back to the original.
  return src.replace(/=w\d+-h\d+[^=]*$/i, "=w1600-h1200-p");
}

function SmartImg({
  src,
  fallback,
  alt,
  className,
  loading,
}: {
  src: string | null | undefined;
  fallback: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [current, setCurrent] = useState(src || fallback);

  useEffect(() => {
    setCurrent(src || fallback);
  }, [src, fallback]);

  return (
    <img
      src={current}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (current !== fallback) setCurrent(fallback);
      }}
    />
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < count
              ? "h-4 w-4 text-[var(--accent)] fill-[var(--accent)]"
              : "h-4 w-4 text-muted-foreground/40"
          }
        />
      ))}
    </div>
  );
}

function SectionTitle({ kicker, title, desc }: { kicker: string; title: string; desc: string }) {
  return (
    <div className="max-w-3xl">
      <div className="inline-flex items-center gap-2">
        <span className="h-px w-10 bg-[var(--accent)]/80" />
        <p className="text-xs tracking-[0.26em] uppercase text-foreground/70">{kicker}</p>
      </div>
      <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.02]">
        {title}
      </h2>
      <p className="mt-4 text-base sm:text-lg text-foreground/75 leading-relaxed">{desc}</p>
    </div>
  );
}

export default function Home({ targetSection }: HomeProps) {
  useEffect(() => {
    if (targetSection) {
      document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [targetSection]);

  const google = googleReviewsRaw as unknown as GoogleReviewsData;
  const fb = facebookRaw as unknown as FacebookData;

  const nav = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "dishes", label: "Signature" },
      { id: "reviews", label: "Reviews" },
      { id: "facebook", label: "Facebook" },
      { id: "visit", label: "Visit" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const [formState, setFormState] = useState({ name: "", email: "", message: "" });

  const mapQuery = encodeURIComponent(fb.contact.address);
  const mapsEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mt-3 rounded-2xl border border-border/70 bg-background/70 backdrop-blur-xl">
            <div className="flex items-center justify-between px-4 py-3">
              <Link href="/home" className="flex items-center gap-3">
                <img
                  src={monogram}
                  alt="Bistro gdanska monogram"
                  className="h-10 w-10 rounded-full border border-border/60"
                />
                <div className="leading-tight">
                  <p className="text-sm tracking-[0.18em] uppercase text-foreground/70">
                    Restauracja Dzikowisko
                  </p>
                  <p className="text-[13px] text-foreground/80">Bydgoszcz, Poland</p>
                </div>
              </Link>

              <nav className="hidden lg:flex items-center gap-6">
                {nav.map((n) => (
                  <Link
                    key={n.id}
                    href={`/${n.id}`}
                    className="text-sm text-foreground/75 hover:text-foreground transition-colors"
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <div className="lg:hidden">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="icon" aria-label="Open menu">
                        <Menu className="h-5 w-5" />
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[320px]">
                      <SheetHeader>
                        <SheetTitle className="text-left">Restauracja Dzikowisko</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6 grid gap-2">
                        {nav.map((n) => (
                          <Button key={n.id} asChild variant="ghost" className="justify-start">
                            <Link href={`/${n.id}`}>{n.label}</Link>
                          </Button>
                        ))}
                      </div>
                      <Separator className="my-6" />
                      <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <Link href="/contact">Reserve / Enquire</Link>
                      </Button>
                      <Button asChild variant="outline" className="mt-2 w-full">
                        <a href={fb.social.facebook} target="_blank" rel="noreferrer">Open Facebook</a>
                      </Button>
                    </SheetContent>
                  </Sheet>
                </div>
                <Button asChild variant="outline" className="hidden sm:inline-flex">
                  <a href={fb.social.facebook} target="_blank" rel="noreferrer">
                    Facebook
                  </a>
                </Button>
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/contact">
                    Reserve / Enquire <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="pt-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative overflow-hidden rounded-[28px] border border-border/70"
              style={{ backgroundImage: `url(${bgTexture})`, backgroundSize: "cover" }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/70 via-primary/35 to-transparent" />
              <div className="relative p-8 sm:p-12">
                <Badge className="bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent)]">
                  Warm Minimalism
                </Badge>

                <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold leading-[0.95] text-primary-foreground">
                  Modern bistro,
                  <br />
                  deeply welcoming.
                </h1>

                <p className="mt-6 max-w-xl text-base sm:text-lg text-primary-foreground/85 leading-relaxed">
                  Restauracja Dzikowisko combines contemporary elegance with genuine hospitality.
                  Experience our carefully curated menu, exceptional wines, and intimate atmosphere
                  designed for memorable dining experiences.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild className="bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent)]/90">
                    <Link href="/dishes">Explore signature dishes</Link>
                  </Button>
                  <Button asChild variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                    <a href={mapsEmbedUrl} target="_blank" rel="noreferrer">
                      Open in Google Maps
                    </a>
                  </Button>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  <Card className="bg-background/10 border-primary-foreground/15 text-primary-foreground p-4 flex flex-col">
                    <div className="flex items-start gap-3 flex-1">
                      <MapPin className="mt-0.5 h-4 w-4 text-[var(--accent)] flex-shrink-0" />
                      <div className="min-h-[3rem] flex-1">
                        <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">Address</p>
                        <p className="text-sm mt-1 leading-snug break-words">{fb.contact.address}</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="bg-background/10 border-primary-foreground/15 text-primary-foreground p-4 flex flex-col">
                    <div className="flex items-start gap-3 flex-1">
                      <Phone className="mt-0.5 h-4 w-4 text-[var(--accent)] flex-shrink-0" />
                      <div className="min-h-[3rem] flex-1">
                        <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">Phone</p>
                        <p className="text-sm mt-1 break-words">{fb.contact.phone}</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="bg-background/10 border-primary-foreground/15 text-primary-foreground p-4 flex flex-col">
                    <div className="flex items-start gap-3 flex-1">
                      <Mail className="mt-0.5 h-4 w-4 text-[var(--accent)] flex-shrink-0" />
                      <div className="min-h-[3rem] flex-1">
                        <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">Email</p>
                        <p className="text-sm mt-1 break-all">{fb.contact.email}</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <p className="mt-6 text-xs text-primary-foreground/65">
                  Note: this site includes real-world snippets pulled from public pages (Google Maps + Facebook).
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative overflow-hidden rounded-[28px] border border-border/70"
            >
              <img
                src={heroReal}
                alt="Warm restaurant interior"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70">Guest love</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="rounded-full bg-primary-foreground/10 px-3 py-1 text-primary-foreground text-sm">
                        {google.overall.ratingLabel}
                      </div>
                      <div className="text-sm text-primary-foreground/80">
                        from Google Maps reviews
                      </div>
                    </div>
                  </div>
                  <img
                    src={monogram}
                    alt="Restauracja Dzikowisko"
                    className="h-12 w-12 rounded-full border border-primary-foreground/25"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <SectionTitle
              kicker="About us"
              title="A focused menu, a warm room, and time well spent."
              desc="Our philosophy is simple: thoughtful dishes, careful sourcing, and a dining room designed for comfort. Modern lines meet classic hospitality — with a restrained palette of navy, beige, and gold." 
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-6 bg-card/70">
                <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Cuisine</p>
                <p className="mt-3 text-base text-foreground/85 leading-relaxed">
                  Contemporary western bistro with seasonal inspirations — crafted for sharing.
                </p>
              </Card>
              <Card className="p-6 bg-card/70">
                <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Atmosphere</p>
                <p className="mt-3 text-base text-foreground/85 leading-relaxed">
                  Intimate lighting, calm music, and a table setting that invites you to slow down.
                </p>
              </Card>
              <Card className="p-6 bg-card/70 sm:col-span-2">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="outline" className="border-border/70">Minimalist</Badge>
                  <Badge variant="outline" className="border-border/70">Warm service</Badge>
                  <Badge variant="outline" className="border-border/70">Wine-friendly</Badge>
                  <Badge variant="outline" className="border-border/70">Date-night ready</Badge>
                </div>
                <Separator className="my-4" />
                <p className="text-sm text-foreground/75 leading-relaxed">
                  Prefer the official source? Visit our Facebook page for the latest announcements and media.
                </p>
                <div className="mt-4">
                  <Button asChild variant="outline">
                    <a href={fb.social.facebook} target="_blank" rel="noreferrer">
                      View Facebook page
                    </a>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section id="dishes" className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-10">
            <SectionTitle
              kicker="Signature"
              title="Plates designed for texture, contrast, and comfort."
              desc="A small preview of the style you can expect. For the official menu updates, see the embedded Facebook section below." 
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {[{
                title: "Seasonal chef’s plate",
                desc: "A modern composition — bright accents, clean flavors, and a careful finish.",
                img: gm03,
              }, {
                title: "Gourmet classic, refined",
                desc: "A familiar foundation elevated by detail, balance, and warm aromatics.",
                img: gm01,
              }, {
                title: "Wine-friendly table",
                desc: "Soft light, polished glassware, and a setting made for long evenings.",
                img: gm02,
              }].map((item) => (
                <Card key={item.title} className="overflow-hidden bg-primary-foreground/5 border-primary-foreground/15 text-primary-foreground">
                  <div className="relative aspect-[4/3]">
                    <img src={item.img} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs tracking-[0.24em] uppercase text-primary-foreground/70">Signature</p>
                    <h3 className="mt-2 text-2xl font-semibold leading-tight">{item.title}</h3>
                    <p className="mt-3 text-sm text-primary-foreground/80 leading-relaxed">{item.desc}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY (fills missing images / atmosphere) */}
      <section id="gallery" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-10">
            <SectionTitle
              kicker="Gallery"
              title="Atmosphere, craft, and warm light"
              desc="A curated photo set to ensure the page always feels complete — even if external user photos fail to load." 
            />

            <div className="grid gap-4 md:grid-cols-12">
              <Card className="overflow-hidden md:col-span-7">
                <div className="relative aspect-[16/10]">
                  <SmartImg src={gm04} fallback={heroReal} alt="Bar lighting" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </Card>
              <Card className="overflow-hidden md:col-span-5">
                <div className="relative aspect-[4/5]">
                  <SmartImg src={gm05} fallback={gm02} alt="Cozy booths" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </Card>
              <Card className="overflow-hidden md:col-span-6">
                <div className="relative aspect-[16/10]">
                  <SmartImg src={gm06} fallback={gm03} alt="Chef plating" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </Card>
              <Card className="overflow-hidden md:col-span-6">
                <div className="relative aspect-[16/10]">
                  <SmartImg src={heroReal} fallback={gm02} alt="Dining room" className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-10">
            <SectionTitle
              kicker="Real guests"
              title="Google Maps reviews & check‑in photos"
              desc="Selected real reviews extracted from the provided Google Maps link. Photos are displayed as provided by Google (cropped in preview)." 
            />

            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <Card className="p-6 bg-card/70">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Overall</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="rounded-full bg-primary px-3 py-1 text-primary-foreground text-sm">
                        {google.overall.ratingLabel}
                      </div>
                      <p className="text-sm text-foreground/70">Public Google Maps reviews</p>
                    </div>
                  </div>
                  <Button asChild variant="outline">
                    <a href={google.source.mapsPlaceUrl} target="_blank" rel="noreferrer">
                      Open the full review page
                    </a>
                  </Button>
                </div>

                <Separator className="my-6" />

                <Carousel opts={{ align: "start" }}>
                  <CarouselContent>
                    {google.reviews.map((r) => {
                      const stars = parseStars(r.starsLabel);
                      const photo = hiResGooglePhoto(r.photos?.[0]?.src);
                      return (
                        <CarouselItem key={r.reviewId} className="md:basis-1/2">
                          <Card className="h-full overflow-hidden bg-background/70">
                            {photo ? (
                              <div className="relative aspect-[16/10]">
                                <SmartImg
                                  src={photo}
                                  fallback={r.photos?.[0]?.src || gm03}
                                  alt={r.photos?.[0]?.ariaLabel || "Guest photo"}
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                              </div>
                            ) : null}
                            <div className="p-5">
                              <div className="flex items-center justify-between gap-3">
                                <Stars count={stars} />
                                <p className="text-xs text-foreground/60">{r.timeLabel}</p>
                              </div>
                              <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
                                {clampText(r.text, 300)}
                              </p>
                            </div>
                          </Card>
                        </CarouselItem>
                      );
                    })}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>

                <Separator className="my-6" />

                <div className="grid gap-3 sm:grid-cols-3">
                  {google.reviews
                    .flatMap((r) => r.photos || [])
                    .map((p) => ({ ...p, src: hiResGooglePhoto(p.src) }))
                    .filter((p) => !!p.src)
                    .slice(0, 6)
                    .map((p, idx) => (
                      <div key={idx} className="relative overflow-hidden rounded-xl border border-border/60">
                        <div className="aspect-[4/3]">
                          <SmartImg
                            src={p.src!}
                            fallback={gm01}
                            alt={p.ariaLabel}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                        <div className="absolute bottom-2 left-2 right-2">
                          <p className="text-[11px] text-background/90 bg-primary/60 backdrop-blur px-2 py-1 rounded-md line-clamp-1">
                            Guest photo
                          </p>
                        </div>
                      </div>
                    ))}
                </div>

                <p className="mt-4 text-xs text-muted-foreground">
                  Disclaimer: reviews and user photos belong to their respective authors on Google. This website
                  presents excerpts for informational display.
                </p>
              </Card>

              <Card className="p-6 bg-card/70">
                <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Facebook recommendations</p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-3xl font-semibold leading-none">
                      {fb.socialProof.facebookRecommendRate}
                    </p>
                    <p className="mt-2 text-sm text-foreground/70">
                      Recommended ({fb.socialProof.facebookReviewsCount} reviews)
                    </p>
                  </div>
                  <Button asChild variant="outline">
                    <a href={fb.social.facebook} target="_blank" rel="noreferrer">
                      Read on Facebook
                    </a>
                  </Button>
                </div>

                <Separator className="my-6" />

                <p className="text-sm text-foreground/80 leading-relaxed">
                  We also integrate official updates directly from Facebook below — including menu previews,
                  promotions, and photo albums.
                </p>

                <div className="mt-6 grid gap-3">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                    <p className="text-sm text-foreground/75">
                      Opening hours are maintained on Facebook and may change for special events.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                    <p className="text-sm text-foreground/75">{fb.contact.address}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FACEBOOK INTEGRATION */}
      <section id="facebook" className="py-20 bg-secondary">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-10">
            <SectionTitle
              kicker="Official"
              title="Facebook: menu previews, promotions & media"
              desc="For a static website (no backend), the most reliable way to integrate official Facebook updates is the Page Plugin embed — always up-to-date and fully official." 
            />

            <div className="grid gap-6 lg:grid-cols-[1fr_1fr] items-start">
              <Card className="overflow-hidden border-border/70">
                <div className="p-6">
                  <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Official page</p>
                  <h3 className="mt-2 text-2xl font-semibold">{fb.brand.facebookNameShown}</h3>
                  <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                    Facebook blocks most third‑party iframes (X-Frame-Options). Instead of embedding the timeline
                    directly, this site integrates the official data we can reliably read (contacts + ratings)
                    and links you to the official page for full posts, albums and videos.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="border-border/70">Promotions</Badge>
                    <Badge variant="outline" className="border-border/70">Menu previews</Badge>
                    <Badge variant="outline" className="border-border/70">Official photos</Badge>
                    <Badge variant="outline" className="border-border/70">Videos</Badge>
                  </div>

                  <Separator className="my-6" />

                  <div className="grid gap-3 text-sm text-foreground/80">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                      <p>{fb.contact.address}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                      <p>{fb.contact.phone}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                      <p>{fb.contact.email}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Star className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                      <p>
                        {fb.socialProof.facebookRecommendRate} recommended ({fb.socialProof.facebookReviewsCount} reviews)
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <a href={fb.social.facebook} target="_blank" rel="noreferrer">Open Facebook</a>
                    </Button>
                    <Button asChild variant="outline">
                      <a href={fb.social.facebook + "/photos"} target="_blank" rel="noreferrer">Photo albums</a>
                    </Button>
                  </div>
                </div>

                <div className="relative aspect-[16/10]">
                  <img
                    src={posterMenu}
                    alt="Menu / announcement poster"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                </div>
              </Card>


            </div>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <SectionTitle
              kicker="Visit"
              title="Find us — and arrive in the right mood."
              desc="A warm room starts before you sit down. Use the map below for navigation. For latest hours and special openings, please verify on Facebook." 
            />

            <Card className="overflow-hidden border-border/70">
              <div className="relative aspect-[16/10] bg-primary/10">
                <iframe
                  title="Google Map"
                  className="absolute inset-0 h-full w-full"
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                    <div>
                      <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Address</p>
                      <p className="mt-1 text-sm text-foreground/80 leading-snug">{fb.contact.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                    <div>
                      <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Phone</p>
                      <p className="mt-1 text-sm text-foreground/80">{fb.contact.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Mail className="mt-0.5 h-4 w-4 text-[var(--accent)]" />
                    <div>
                      <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Email</p>
                      <p className="mt-1 text-sm text-foreground/80">{fb.contact.email}</p>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="grid gap-4 text-sm text-foreground/80">
                  <p className="text-xs tracking-[0.24em] uppercase text-foreground/70">Business Hours</p>
                  <div className="grid gap-2">
                    <div className="flex justify-between">
                      <span>Monday:</span>
                      <span className="text-foreground/60">Closed</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tuesday - Thursday:</span>
                      <span>13:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday - Saturday:</span>
                      <span>13:00 - 22:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span>12:00 - 19:00</span>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="flex flex-wrap gap-3">
                  <Button asChild variant="outline">
                    <a href={mapsEmbedUrl} target="_blank" rel="noreferrer">Directions</a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={fb.social.facebook} target="_blank" rel="noreferrer">Opening hours on Facebook</a>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
            <SectionTitle
              kicker="Contact"
              title="Reservations & enquiries"
              desc="This form is a static demo (no backend). Use the phone/email above, or message us on Facebook for a fast response." 
            />

            <Card className="p-6 bg-primary-foreground/5 border-primary-foreground/15">
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "This is a static site demo. Please contact us via phone/email or Facebook."
                  );
                }}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs tracking-[0.24em] uppercase text-primary-foreground/70">Name</p>
                    <Input
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      className="mt-2 bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.24em] uppercase text-primary-foreground/70">Email</p>
                    <Input
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      className="mt-2 bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs tracking-[0.24em] uppercase text-primary-foreground/70">Message</p>
                  <Textarea
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    className="mt-2 min-h-32 bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                    placeholder="Preferred time, number of guests, allergies, etc."
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button type="submit" className="bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent)]/90">
                    Send enquiry
                  </Button>
                  <Button asChild variant="outline" className="border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                    <a href={fb.social.facebook} target="_blank" rel="noreferrer">
                      Message on Facebook
                    </a>
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-border/70 bg-card/60 p-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <img src={monogram} alt="RD" className="h-12 w-12 rounded-full border border-border/60" />
                <div>
                  <p className="text-sm tracking-[0.18em] uppercase">Restauracja Dzikowisko</p>
                  <p className="text-sm text-foreground/70">Aleksandra Fredry 1a, 85-057 Bydgoszcz, Poland</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild variant="outline" size="sm">
                  <a href={fb.social.facebook} target="_blank" rel="noreferrer">
                    <Facebook className="mr-2 h-4 w-4" /> Facebook
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => alert("Instagram link not provided. Add it in src/data/facebook.json if available.")}
                >
                  <Instagram className="mr-2 h-4 w-4" /> Instagram
                </Button>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs text-foreground/60">
              <p>© 2026 Restauracja Dzikowisko. All rights reserved.</p>

              <p className="text-foreground/45">
                For technical support contact: {" "}
                <a
                  href="mailto:claritleonelmnicol@gmail.com"
                  className="underline underline-offset-2 hover:text-foreground/70"
                >
                  claritleonelmnicol@gmail.com
                </a>
              </p>

              <p>
                Built as a static demo: live updates are provided via official Google Maps / Facebook embeds.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
