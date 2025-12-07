// src/pages/Home.jsx
import React, { useRef } from "react";
import Banner from "../components/Banner";
import LocationMap from "../components/LocationMap";

function Home() {
  const mapRef = useRef(null);

  const scrollToMap = () => {
    mapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Banner with button */}
      <Banner scrollToMap={scrollToMap} />

      {/* Google Map */}
      <div ref={mapRef}>
        <LocationMap />
      </div>
    </div>
  );
}

export default Home;
