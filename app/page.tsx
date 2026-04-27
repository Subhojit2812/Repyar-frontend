import { FleetLandingPage } from "../components/fleet-landing-page";

const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;

export default function HomePage() {
  return <FleetLandingPage calendlyUrl={calendlyUrl} />;
}
