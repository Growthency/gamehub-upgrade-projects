import React, { useState, useEffect } from 'react';
import { useSpring, animated } from '@react-spring/web';
import BannerSlider from '../components/BannerSlider';
import PopularGames from '../components/PopularGames';
import Newsletter from '../components/Newsletter';
import GameCategories from '../components/GameCategories'; // New
import SpecialOffers from '../components/SpecialOffers'; // New
import FaqSection from '../components/FaqSection'; // New
import useTitle from '../hooks/useTitle';
import games from '../games.json';
import Loader from '../components/Loader';

const Home = () => {
  useTitle('Home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => { setLoading(false); }, 700);
    return () => clearTimeout(timer);
  }, []);

  const pageAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(20px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    config: { duration: 500 },
  });

  if (loading) return <Loader />;

  return (
    <animated.div style={pageAnimation}>
      {/* Section 1: Banner (Navbar & Footer are in MainLayout) */}
      <BannerSlider games={games} />
      
      {/* Section 2: Categories */}
      <GameCategories />
      
      {/* Section 3: Popular Games */}
      <PopularGames games={games} />
      
      {/* Section 4: Special Offers */}
      <SpecialOffers />
      
      {/* Section 5: FAQ */}
      <FaqSection />
      
      {/* Section 6: Newsletter */}
      <Newsletter />
    </animated.div>
  );
};

export default Home;