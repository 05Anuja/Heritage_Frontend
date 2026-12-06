import React from "react";
import Hero from "../components/home/Hero";
import ExploreOurCollection from "../components/home/ExploreOurCollection";
import OurHeritage from "../components/home/OurHeritage";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Newsletter from "../components/home/Newsletter";
import HomeCTA from "../components/home/HomeCTA";

const Home = () => {
  return (
    <>
      <Hero />
      <OurHeritage />
      <ExploreOurCollection />
      <WhyChooseUs />
      <Newsletter />
      <HomeCTA />
    </>
  );
};

export default Home;
