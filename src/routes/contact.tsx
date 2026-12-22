import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/brand";
import { WhatsAppIcon } from "@/components/site-nav";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact American Cafe | WhatsApp 7710 59 6060" },
      {
        name: "description",
        content:
          "Contact American Cafe on WhatsApp or phone at 7710 59 6060, or follow @american_cafe_60 on Instagram. Pickup orders only.",
      },
      { property: "og:title", content: "Contact American Cafe" },
      {
        property: "og:description",
        content: "Call or WhatsApp 7710 59 6060 to place your pickup order.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pb-16">
      <section className="bg-navy py-12 text-center">
        <p className="script text-2xl text-gold">Say hello</p>
        <h1 className="mt-1 text-4xl uppercase text-navy-foreground sm:text-5xl">
          Contact American Cafe
        </h1>
      </section>

      <div className="mx-auto grid max-w-5xl gap-5 px-5 py-14 sm:grid-cols-2 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-card)]">
          <h2 className="text-xl uppercase text-navy">Reach us</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Phone className="size-5 shrink-0 text-red" />
              <div className="min-w-0">
                <dt className="font-extrabold text-navy">WhatsApp / Phone</dt>
                <dd className="text-muted-foreground">{site.phoneDisplay}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Instagram className="size-5 shrink-0 text-red" />
              <div className="min-w-0">
                <dt className="font-extrabold text-navy">Instagram</dt>
                <dd className="text-muted-foreground">{site.instagramHandle}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="size-5 shrink-0 text-red" />
              <div className="min-w-0">
                <dt className="font-extrabold text-navy">Address</dt>
                <dd className="text-muted-foreground">
                  {site.address || "Near T-Point, Malsian Lohian Road, Lohian Khas, Jalandhar-144629, Punjab."}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-border bg-cream p-7 shadow-[var(--shadow-card)]">
          <h2 className="text-xl uppercase text-navy">Quick actions</h2>
          <Button asChild variant="red" size="lg" className="w-full font-extrabold">
            <a href={waLink("Hi American Cafe! I'd like to place a pickup order.")} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </Button>
          <Button asChild variant="navy" size="lg" className="w-full font-extrabold">
            <a href={`tel:+${site.phoneIntl}`}>
              <Phone /> Call Us
            </a>
          </Button>
          <Button asChild variant="outlineNavy" size="lg" className="w-full font-extrabold">
            <a href={site.instagramUrl} target="_blank" rel="noreferrer">
              <Instagram /> Instagram
            </a>
          </Button>
          <Button
            asChild
            variant="outlineNavy"
            size="lg"
            className="w-full font-extrabold"
            disabled={!site.mapsUrl}
          >
            <a
              href={site.mapsUrl || "https://www.google.com/maps/search/american+cafe"}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin /> Google Maps
            </a>
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading title="Pickup Only" subtitle={site.pickupOnlyNotice} />
      </div>
    </div>
  );
}
