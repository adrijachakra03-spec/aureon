import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Performance from "./components/Performance";
import Craftsmanship from "./components/Craftsmanship";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="bg-[#141312] text-[#F5F2ED]">
      <Navbar />

      <Hero />

      <Intro />

      <Performance />

      <Craftsmanship />

      <CTA />

      <Footer />
    </main>
  );
}

export default App;