import React from "react";
import { HomeClient } from "@/components/HomeClient";
import { BUSINESS_INFO } from "@/data/business";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: BUSINESS_INFO.name,
  founder: {
    "@type": "Person",
    name: BUSINESS_INFO.legalName,
  },
  telephone: BUSINESS_INFO.phoneFormatted,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sri Ram Complex, Near HDFC ATM, New ByPass Road, Anisabad",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: BUSINESS_INFO.pinCode,
    addressCountry: "IN",
  },
  areaServed: ["Patna", "Ranchi", "Kolkata", "India"],
  serviceType: [
    "Local Taxi Service",
    "Outstation Taxi Service",
    "Airport Pickup",
    "Railway Station Pickup",
    "Corporate Travel",
    "Wedding Car Rental",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeClient />
    </>
  );
}
