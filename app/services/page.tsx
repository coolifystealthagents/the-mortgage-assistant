import ServiceOverview from "./ServiceOverview";
import type { Metadata } from "next";
import {site} from "@/lib/site";

export const metadata: Metadata = {
  title: 'Mortgage operations support services',
  description: 'Compare clearly bounded support roles for mortgage file, borrower, pipeline, closing, partner, and marketing workflows.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: `Mortgage operations support services | ${site.name}`,
    description: 'Choose a defined mortgage operations queue, see what the role needs and produces, and keep every lending decision with your authorized team.',
    images: [{ url: '/images/mortgage/heroes/services-workflow.jpg', width: 1672, height: 941, alt: 'Mortgage operations team mapping an administrative workflow around a conference table' }],
  },
};

export default function ServicesPage() {
  return <main data-typography-page="services"><ServiceOverview/></main>;
}
