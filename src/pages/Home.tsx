import Hero from '../sections/Hero';
import About from '../sections/About';

interface HomeProps {
  ready: boolean;
}

export default function Home({ ready }: HomeProps) {
  return (
    <main>
      <Hero ready={ready} />
      <About />
    </main>
  );
}