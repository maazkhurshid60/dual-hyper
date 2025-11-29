import Footer from "./components/Footer";
import Hero from "./components/Hero";
import JoinOurCommunity from "./components/JoinOurCommunity";
import Navbar from "./components/Navbar";
import RoadMap from "./components/RoadMap";
import WhyChose from "./components/WhyChose";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <WhyChose />
      <RoadMap/>
      <JoinOurCommunity/>
      <Footer />
    </main>
  );
}
