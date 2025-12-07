import React from "react";

const Location = () => {

  return (
    <>
      <div id="google-map-section" style={{ padding: "50px", textAlign:"center"}}>
        <h2>Our Location</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.174329003786!2d78.04124257480403!3d30.289098406939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929d07c0300a5%3A0xd3f30f743577e6e0!2sDecathlon%20Sports%20-%20Dehradun!5e0!3m2!1sen!2sin!4v1765084944324!5m2!1sen!2sin"
          width="20%"
          height="50%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map - Decathlon Dehradun"
        />
      </div>

    </>
  )
}

export default Location;