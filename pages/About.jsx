import React from "react";
// import "./about.css";
import ownerImg from "./owner.jpeg";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* LEFT SIDE TEXT  */}
        <div className="about-text">
          <h1>About Us</h1>
          <p>
            Punjabiya De Momos is the brainchild of Somnath, who brings his
            passion for fresh, handmade momos to the heart of Dehradun.
            Nestled conveniently near Decathlon Dehradun, the stall has quickly
            become a favorite spot for locals and visitors craving authentic
            flavors. Somnath’s vision was simple yet bold: to offer high-quality,
            delicious momos that are served hot and made with love.
          </p>

          <h2>Our Journey</h2>
          <p>
            <div className="about-image">
              <img src={ownerImg} alt="Owner of Punjabiya De Momos" style={{width:"20%", height:"10%", borderRadius: "12px", display: "block",}}/>
            </div>
            Opened in 2025, Punjabiya De Momos started as a small stall with a
            big dream. From experimenting with different fillings to perfecting
            the dough, every step was taken to ensure that every momo delights
            the senses. The stall has grown steadily, drawing in food lovers
            from all around the city who appreciate freshly prepared, handmade
            delights.
          </p>

          <h2>Why Choose Us</h2>
          <p>
            At Punjabiya De Momos, freshness and taste come first. Each momo is
            crafted meticulously, with a perfect balance of flavors that reflect
            Somnath’s dedication and culinary skill. Whether you’re stopping by
            for a quick snack or bringing friends for a tasty treat, the stall
            promises a memorable eating experience.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
