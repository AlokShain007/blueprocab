import heroBg from "../../public/images/hero-bg.jpg";
import fleetDzire from "../../public/images/fleet-dzire.jpg";
import fleetErtiga from "../../public/images/fleet-ertiga.jpg";
import fleetInnova from "../../public/images/fleet-innova.jpg";
import fleetWedding from "../../public/images/fleet-wedding.jpg";
import founderMunna from "../../public/images/founder-munna.jpg";
import type { StaticImageData } from "next/image";

export const BUSINESS_INFO = {
  name: "Blue Pro Cab",
  legalName: "Munna Kumar",
  founderTitle: "Founder & Proprietor",
  gstNumber: "10DEQPK0575D1ZR",
  gstDate: "03/04/2026",
  phoneDisplay: "8409408169",
  phoneFormatted: "+91 8409408169",
  telHref: "tel:+918409408169",
  whatsappNumber: "918409408169",
  addressLine: "Sri Ram Complex, Near HDFC ATM, New ByPass Road, Anisabad, Patna-2.",
  cityState: "Patna, Bihar, India",
  pinCode: "800002",
  landmark: "Near HDFC ATM & Telephone Ground, New ByPass Road, Anisabad",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sri+Ram+Complex+Near+HDFC+ATM+New+ByPass+Road+Anisabad+Patna+800002",
  tagline: "Your Journey, Our Priority",
  subtitle: "Reliable Taxi Services for Local and Outstation Travel",
  pillars: ["Reliable", "Clean", "On Time"],
  values: ["Safe", "Punctual", "Professional"],
} as const;

export const IMAGES = {
  heroBg,
  founderMunna,
};

export type JourneyType = "Local" | "Outstation";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  journeyType: JourneyType;
  iconName:
    | "compass"
    | "clock"
    | "plane"
    | "briefcase"
    | "globe"
    | "mapPin"
    | "repeat"
    | "luggage";
}

export const LOCAL_SERVICES: ServiceItem[] = [
  {
    id: "city-tour",
    title: "City Tour – 8 Hours / 80 KM",
    description:
      "Dedicated cab and chauffeur for full-day Patna city sightseeing, errands, and multi-stop visits.",
    tag: "8 Hrs / 80 KM",
    journeyType: "Local",
    iconName: "compass",
  },
  {
    id: "hourly-rental",
    title: "Hourly Rental",
    description:
      "Flexible point-to-point and hourly cab hire across Patna for meetings, shopping, and family visits.",
    tag: "Flexible Hours",
    journeyType: "Local",
    iconName: "clock",
  },
  {
    id: "airport-railway",
    title: "Airport & Railway Station Pickup",
    description:
      "Punctual pickups and drops for Jay Prakash Narayan International Airport and Patna railway stations.",
    tag: "On-Time Transfers",
    journeyType: "Local",
    iconName: "plane",
  },
  {
    id: "corporate-travel",
    title: "Corporate Travel",
    description:
      "Clean, professionally driven vehicles tailored for business executives, client visits, and office commutes.",
    tag: "GST Registered",
    journeyType: "Local",
    iconName: "briefcase",
  },
];

export const OUTSTATION_SERVICES: ServiceItem[] = [
  {
    id: "all-india",
    title: "Patna to All Over India",
    description:
      "Interstate and intercity cab services departing from Patna to major destinations across India.",
    tag: "Pan-India Routes",
    journeyType: "Outstation",
    iconName: "globe",
  },
  {
    id: "patna-ranchi",
    title: "Patna to Ranchi",
    description:
      "Comfortable highway travel connecting Patna and Ranchi with experienced outstation drivers.",
    tag: "Popular Route",
    journeyType: "Outstation",
    iconName: "mapPin",
  },
  {
    id: "patna-kolkata",
    title: "Patna to Kolkata",
    description:
      "Dependable long-distance sedan, SUV, and MPV cabs between Patna and Kolkata.",
    tag: "Popular Route",
    journeyType: "Outstation",
    iconName: "mapPin",
  },
  {
    id: "one-way-round-trip",
    title: "One Way / Round Trip",
    description:
      "Choose direct one-way drops or multi-day round-trip bookings tailored to your itinerary.",
    tag: "Flexible Trips",
    journeyType: "Outstation",
    iconName: "repeat",
  },
  {
    id: "travel-packages",
    title: "Travel Packages",
    description:
      "Custom family, pilgrimage, and holiday cab packages planned around your travel dates.",
    tag: "Custom Plans",
    journeyType: "Outstation",
    iconName: "luggage",
  },
];

export interface FleetVehicle {
  id: string;
  name: string;
  category: string;
  label: string;
  image: StaticImageData;
  summary: string;
  idealFor: string[];
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: "dzire",
    name: "Dzire",
    category: "Sedan",
    label: "Dzire – Sedan",
    image: fleetDzire,
    summary:
      "Refined, fuel-efficient compact sedan ideal for solo travelers, couples, airport transfers, and city rides.",
    idealFor: ["City Tour (8Hrs / 80KM)", "Airport & Railway Pickup", "Corporate & Solo Trips"],
  },
  {
    id: "ertiga",
    name: "Ertiga",
    category: "SUV",
    label: "Ertiga – SUV",
    image: fleetErtiga,
    summary:
      "Spacious family SUV with comfortable cabin seating and ample room for outstation luggage.",
    idealFor: ["Family Outstation Trips", "Patna to Ranchi / Kolkata", "Group City Travel"],
  },
  {
    id: "innova",
    name: "Innova",
    category: "MPV",
    label: "Innova – MPV",
    image: fleetInnova,
    summary:
      "Executive highway MPV engineered for long-distance comfort, corporate delegations, and smooth rides.",
    idealFor: ["Long Highway Journeys", "Corporate Delegations", "Multi-Day Travel Packages"],
  },
  {
    id: "wedding-car",
    name: "Wedding Car",
    category: "Luxury",
    label: "Wedding Car – Luxury",
    image: fleetWedding,
    summary:
      "Elegantly presented luxury wedding car service for grand bridal entries, VIP guests, and special ceremonies.",
    idealFor: ["Weddings & Receptions", "VIP Guest Transfers", "Special Occasions"],
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName:
    | "armchair"
    | "shieldCheck"
    | "route"
    | "planeTakeoff"
    | "building2"
    | "sparkles";
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Comfortable Journeys",
    description:
      "Clean, well-maintained sedans, SUVs, and MPVs prepared before every local and outstation trip.",
    iconName: "armchair",
  },
  {
    title: "Reliable Taxi Service",
    description:
      "Direct communication, punctual arrival, and a GST-registered Patna operator you can depend on.",
    iconName: "shieldCheck",
  },
  {
    title: "Local and Outstation Travel",
    description:
      "Seamless rides within Patna as well as one-way, round-trip, and pan-India outstation journeys.",
    iconName: "route",
  },
  {
    title: "Airport & Railway Pickup",
    description:
      "Timely station and airport pickups so your arrival and departure schedules stay stress-free.",
    iconName: "planeTakeoff",
  },
  {
    title: "Corporate Transportation",
    description:
      "Professional chauffeur-driven service suited for executives, visiting teams, and business travel.",
    iconName: "building2",
  },
  {
    title: "Wedding Car Services",
    description:
      "Dedicated luxury wedding cars delivered clean and on time for memorable wedding celebrations.",
    iconName: "sparkles",
  },
];

export const VERIFIED_METRICS = [
  {
    value: 8,
    suffix: " Hrs",
    label: "City Tour Duration",
    detail: "Standard local tour package",
  },
  {
    value: 80,
    suffix: " KM",
    label: "City Tour Distance",
    detail: "Included in 8Hrs / 80KM plan",
  },
  {
    value: 4,
    suffix: "",
    label: "Fleet Categories",
    detail: "Sedan, SUV, MPV & Luxury",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Contact Us", href: "#contact" },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

