import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Home from "./components/home/Home";
import Journey from "./components/journey/Journey";
import Background from "./components/layout/Background";
import ThemeToggle from "./components/layout/ThemeToggle";
import Work from "./components/work/Work";

// Urutan bagian halaman. Teks dan data ada di app/content/.
export default function Page() {
  return (
    <div className="page relative min-h-screen shrink-0 overflow-x-clip bg-[#f4f0e6] text-black">
      <ThemeToggle />
      <Background />
      <Home />
      <Work />
      <About />
      <Journey />
      <Contact />
    </div>
  );
}
