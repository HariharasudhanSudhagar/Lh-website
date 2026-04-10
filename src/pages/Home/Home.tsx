import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import "./home.css";
import ProgramsSection from "../../components/Programs/ProgramsSection";
import HighlightsPanel from "../../components/Highlights/HighlightsPanel";
import ConnectSection from "../../components/Connection/Connection";
import Footer from "../../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProgramsSection />
      <HighlightsPanel />
      <ConnectSection />
      <Footer />
    </>
  );
}
  