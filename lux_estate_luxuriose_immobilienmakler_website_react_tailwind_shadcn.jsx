import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, KeyRound, MapPin, Phone, Mail, ShieldCheck, Star, Timer, TrendingUp, Users } from "lucide-react";

/**
 * LuxEstate – Luxuriöse Immobilienmakler-Website
 * Stack: React + Tailwind + shadcn/ui + Framer Motion
 * Hinweise:
 * - Passen Sie die Variablen unter "Brand Settings" an Ihre Firma an.
 * - Bilder/Links sind Platzhalter und sollten durch eigene Medien ersetzt werden.
 * - Psychologische Trigger: Social Proof, Autorität, Verknappung, Reziprozität, Commitment & Konsistenz,
 *   Verlustaversion, Vertrauenssiegel, Risikoumkehr (Zufriedenheitsversprechen), Dringlichkeit (dezente Timer- und "Neu"-Badges).
 */

// ===== Brand Settings (hier anpassen) =====
const brand = {
  companyName: "LuxEstate Immobilien",
  tagline: "Exklusive Immobilien für besondere Ansprüche",
  founderName: "A. Dimitriou",
  years: 12,
  phone: "+49 30 1234567",
  email: "kontakt@luxestate.de",
  address: "Kurfürstendamm 123, 10711 Berlin",
  primary: "from-zinc-900 via-zinc-900 to-black",
  accent: "from-white via-white to-white", // Weiß statt dunkelblau
  goldText: "bg-clip-text text-transparent bg-gradient-to-r from-white to-white", // Weißer Verlauf für bessere Lesbarkeit
};

// ===== Dummy-Daten (Ersetzen) =====
const listings = [
  {
    id: 1,
    title: "Penthouse über den Dächern Berlins",
    location: "Berlin-Charlottenburg",
    price: "4.250.000 €",
    area: "285 m²",
    beds: 4,
    baths: 3,
    image: "https://images.unsplash.com/photo-1505692794403-34d4982f88aa?q=80&w=1200&auto=format&fit=crop",
    badge: "Nur 2 Einheiten verfügbar",
  },
  {
    id: 2,
    title: "Seevilla mit Privatsteg",
    location: "Starnberger See",
    price: "8.900.000 €",
    area: "540 m²",
    beds: 6,
    baths: 6,
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c52f?q=80&w=1200&auto=format&fit=crop",
    badge: "Neu eingetroffen",
  },
  {
    id: 3,
    title: "Historisches Palais – kernsaniert",
    location: "Dresden-Altstadt",
    price: "3.650.000 €",
    area: "410 m²",
    beds: 5,
    baths: 4,
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop",
    badge: "Diskrete Vermarktung",
  },
];

const awards = [
  { label: "Top Makler DACH", year: "2023" },
  { label: "Luxury Property Guild", year: "Mitglied" },
  { label: "Trusted Service", year: "5★" },
];

export default function LuxEstate() {
  return (
    <div className={`min-h-screen bg-gradient-to-b ${brand.primary} text-zinc-100`}> 
      {/* SEO/Schema.org */}
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        name: brand.companyName,
        email: brand.email,
        telephone: brand.phone,
        address: brand.address,
        areaServed: "Deutschland",
        url: "https://www.ihre-domain.de",
      })}</script>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Crown className="w-6 h-6" />
            <span className={`font-serif text-xl ${brand.goldText}`}>{brand.companyName}</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#angebote" className="hover:text-white/80">Angebote</a>
            <a href="#services" className="hover:text-white/80">Leistungen</a>
            <a href="#about" className="hover:text-white/80">Über uns</a>
            <a href="#prozess" className="hover:text-white/80">Prozess</a>
            <a href="#kontakt" className="hover:text-white/80">Kontakt</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={`tel:${brand.phone}`} className="hidden sm:flex items-center gap-2 text-sm opacity-90">
              <Phone className="w-4 h-4" /> {brand.phone}
            </a>
            <Button className="bg-gradient-to-r from-amber-400 to-yellow-600 text-black font-semibold border border-yellow-300/30 hover:opacity-90" asChild>
              <a href="#bewertung">Kostenlose Wertermittlung</a>
            </Button>
          </div>
        </div>
      </header>

      {/* ... Rest des Codes bleibt gleich ... */}
    </div>
  );
}
