
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Black Friday 2026 Adelaide | Tailorobe Bespoke Tailors",
  description:
    "Discover Black Friday at Tailorobe Bespoke Tailors in Adelaide. Explore made-to-measure suits, bespoke tailoring and book your fitting at our stores.",
  alternates: {
    canonical: "https://tailorobe.com.au/black-friday",
  },
  openGraph: {
    title: "Black Friday 2026 | Tailorobe Bespoke Tailors",
    description:
      "Explore Black Friday at Tailorobe. Discover bespoke tailoring and made-to-measure style in Adelaide.",
    url: "https://tailorobe.com.au/black-friday",
    siteName: "Tailorobe Bespoke Tailors",
    type: "website",
  },
};

export default function BlackFridayPage() {
  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full border border-accent" />
          <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full border border-accent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.4em] text-accent">
            Tailorobe Bespoke Tailors · Adelaide
          </p>

          <h1 className="font-display text-4xl font-bold uppercase tracking-wider md:text-6xl lg:text-7xl">
            Black Friday
            <span className="mt-3 block text-accent">2026</span>
          </h1>

          <div className="mx-auto my-8 h-px w-24 bg-accent" />

          <p className="mx-auto max-w-2xl text-base leading-8 text-white/80 md:text-lg">
            Make your next occasion unforgettable. Discover refined style,
            made-to-measure suits and bespoke tailoring at Tailorobe.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/booking"
              className="bg-accent px-8 py-4 text-sm font-bold uppercase tracking-widest text-primary transition hover:bg-white"
            >
              Book Your Fitting
            </Link>

            <Link
              href="/products"
              className="border border-white/50 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:border-accent hover:text-accent"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
          Black Friday at Tailorobe
        </p>

        <h2 className="font-display text-3xl font-bold md:text-4xl">
          A Better Fit Starts Here
        </h2>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-muted-foreground">
          Whether you are preparing for a wedding, graduation, formal event
          or simply upgrading your wardrobe, Tailorobe brings personal
          style and considered craftsmanship together. Visit us in Adelaide
          and speak with our team about your next made-to-measure look.
        </p>
      </section>

      {/* Services */}
      <section className="bg-muted/40 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
              Discover Tailorobe
            </p>

            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Find Your Perfect Style
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-border bg-background p-8 text-center">
              <h3 className="font-display text-xl font-bold">
                Made-to-Measure Suits
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Explore suits tailored around your measurements, preferences
                and personal style.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-accent hover:underline"
              >
                Shop Suits →
              </Link>
            </div>

            <div className="border border-border bg-background p-8 text-center">
              <h3 className="font-display text-xl font-bold">
                Custom Suit Builder
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Create your look by exploring customisation options and
                details for your suit.
              </p>
              <Link
                href="/builder"
                className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-accent hover:underline"
              >
                Build Your Suit →
              </Link>
            </div>

            <div className="border border-border bg-background p-8 text-center">
              <h3 className="font-display text-xl font-bold">
                Book a Fitting
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Visit our team for a fitting and discuss the right look for
                your next occasion.
              </p>
              <Link
                href="/booking"
                className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-accent hover:underline"
              >
                Make a Booking →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stores */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Visit Us in Adelaide
          </p>

          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Two Locations. One Tailorobe Experience.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-border p-8">
            <h3 className="font-display text-xl font-bold">
              West Richmond
            </h3>
            <p className="mt-3 leading-7 text-muted-foreground">
              Shop 3/196 Marion Road
              <br />
              West Richmond, Adelaide SA 5033
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Shop+3%2F196+Marion+Road+West+Richmond+Adelaide+SA+5033"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-accent hover:underline"
            >
              Get Directions →
            </a>
          </div>

          <div className="border border-border p-8">
            <h3 className="font-display text-xl font-bold">
              Walkerville
            </h3>
            <p className="mt-3 leading-7 text-muted-foreground">
              Shop 2/117 Walkerville Terrace
              <br />
              Walkerville SA 5081
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=2%2F117+Walkerville+Terrace+Walkerville+SA+5081"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-accent hover:underline"
            >
              Get Directions →
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary px-6 py-20 text-center text-white">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-accent">
          Tailorobe Bespoke Tailors
        </p>

        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Your Next Look Starts Here
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">
          Get in touch with our team or book your fitting at one of our
          Adelaide stores.
        </p>

        <Link
          href="/booking"
          className="mt-8 inline-block bg-accent px-9 py-4 text-sm font-bold uppercase tracking-widest text-primary transition hover:bg-white"
        >
          Book Your Fitting
        </Link>

        <p className="mt-6 text-sm text-white/70">
          Call us:{" "}
          <a href="tel:0414053773" className="text-accent hover:underline">
            0414 053 773 | 0411 491 154
          </a>
        </p>
      </section>
    </main>
  );
}
