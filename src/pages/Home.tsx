import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Works from '../sections/Works';
import Journey from '../sections/Journey';
import Contact from '../sections/Contact';

interface HomeProps {
  ready: boolean;
}

export default function Home({ ready }: HomeProps) {
  return (
    <main>
      <Hero ready={ready} />
      <About />
      <Skills />
      <Works />
      <Journey />
      <Contact />
    </main>
  );
}