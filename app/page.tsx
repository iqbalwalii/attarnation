import Image from "next/image";
import React from "react";
import Hero from "./Components/Hero";
import FeaturedProducts from "./Components/FeaturedProds";

export default function Home() {
  return (
    <React.Fragment>
      <Hero/>
      <FeaturedProducts/>
    </React.Fragment>
  );
}
