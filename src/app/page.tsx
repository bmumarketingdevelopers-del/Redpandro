import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Business } from "@/components/Business";
import { CallToAction } from "@/components/CallToAction";
import { Capabilities } from "@/components/Capabilities";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Inbox } from "@/components/Inbox";
import { Talk } from "@/components/Talk";
import { Trust } from "@/components/Trust";

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Hero />
        <Inbox />
        <Talk />
        <Capabilities />
        <Business />
        <Trust />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
