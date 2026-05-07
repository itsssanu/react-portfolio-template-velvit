import Navbar from "./Navbar";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Works from "./Works";
import Process from "./Process";
import Stats from "./Stats";
import About from "./About";
import Testimonial from "./Testimonial";
import Services from "./Services";
import Blog from "./Blog";
import Footer from "./Footer";
import Cursor from "./Cursor";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Cursor />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Works />
      <Testimonial />
      <Process />
      <Stats />
      <Blog />
      <Services />
      <Footer />
    </main>
  );
}