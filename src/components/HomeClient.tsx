"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { FLEET_VEHICLES, JourneyType } from "@/data/business";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AboutSection } from "./AboutSection";
import { ServicesSection } from "./ServicesSection";
import { FleetSection } from "./FleetSection";
import { WhyChooseUs } from "./WhyChooseUs";
import { BookingSection } from "./BookingSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { MobileActionBar } from "./MobileActionBar";

export function HomeClient() {
  const [selectedVehicle, setSelectedVehicle] = useState<string>(
    FLEET_VEHICLES[0].label
  );
  const [journeyType, setJourneyType] = useState<JourneyType>("Local");
  const [dropLocation, setDropLocation] = useState<string>("");

  const handleSelectService = (type: JourneyType, dropHint?: string) => {
    setJourneyType(type);
    if (dropHint) {
      setDropLocation(dropHint);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AboutSection />
          <ServicesSection onSelectService={handleSelectService} />
          <FleetSection
            selectedVehicleLabel={selectedVehicle}
            onBookVehicle={setSelectedVehicle}
          />
          <WhyChooseUs />
          <BookingSection
            selectedVehicle={selectedVehicle}
            onVehicleChange={setSelectedVehicle}
            journeyType={journeyType}
            onJourneyTypeChange={setJourneyType}
            dropLocation={dropLocation}
            onDropLocationChange={setDropLocation}
          />
          <ContactSection />
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </MotionConfig>
  );
}
