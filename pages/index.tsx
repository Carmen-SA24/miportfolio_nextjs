
import Head from 'next/head';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/sections/Hero';
import Explore from '../components/sections/Explore';
import Projects from '../components/sections/Projects';
import Community from '../components/sections/Community';
import Contact from '../components/sections/Contact';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);

  useEffect(() => {
    if (!isDarkTheme) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [isDarkTheme]);

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = (): void => {
    setIsMenuOpen(false);
  };

  const toggleTheme = (): void => {
    setIsDarkTheme(!isDarkTheme);
    document.body.classList.toggle('light-mode');
  };

  return (
    <>
      <Head>
        <title>Desarrollador Frontend</title>
        <meta name="description" content="Portafolio de Carmen - Desarrolladora Frontend" />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </Head>
      <Navbar
        isMenuOpen={isMenuOpen}
        isDarkTheme={isDarkTheme}
        toggleMenu={toggleMenu}
        closeMenu={closeMenu}
        toggleTheme={toggleTheme}
      />
      <Hero />
      <Explore />
      <Projects />
      <Community />
      <Contact />
      <Footer />
    </>
  );
}