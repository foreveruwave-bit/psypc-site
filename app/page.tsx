import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import AdBand from '../components/AdBand';
import Teams from '../components/Teams';
import Events from '../components/Events';
import Sponsors from '../components/Sponsors';
import Blog from '../components/Blog';
import Gallery from '../components/Gallery';
import Contacts from '../components/Contacts';
import Support from '../components/Support';
import Footer from '../components/Footer';
import { ADBANDS } from '../lib/data';

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <AdBand id="promo" {...ADBANDS.open} />
        <Teams />
        <Events />
        <Sponsors />
        <Blog />
        <Gallery />
        <AdBand id="promo-2" {...ADBANDS.friend} />
        <Contacts />
        <Support />
      </main>
      <Footer />
    </>
  );
}
