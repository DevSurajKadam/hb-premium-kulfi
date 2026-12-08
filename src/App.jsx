import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import Flavours from './sections/Flavours.jsx';
import Story from './sections/Story.jsx';
import Ingredients from './sections/Ingredients.jsx';
import WhyChoose from './sections/WhyChoose.jsx';
import Gallery from './sections/Gallery.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#flavours">Skip to flavours</a>
      <Navbar />
      <main>
        <Hero />
        <Flavours />
        <Story />
        <Ingredients />
        <WhyChoose />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
