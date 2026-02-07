import About from "@/components/About";
import Case from "@/components/Case";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import Services from "@/components/Services";

export default function Home() {
  return (
    <div className="bg-amber-50 overflow-hidden">
      <main>
        <Nav />
        <Hero />
        <About />
        <Services />
        <Projects />
        <Case />
        <Footer />
      </main>
    </div>
  );
}
