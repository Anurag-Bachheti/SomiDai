import React from "react";
import "./banner.css";

const Banner = ({
  image = "/momoPic.jpg",
  alt = "Momo Stall banner",
  title = "PUNJABIYA DE MOMOS",
  subtitle = "Fresh handmade momos — served hot!",
  ctaText = "View Menu",
  ctaHref = "#menu-section",
  height = "60vh",         // can pass e.g. "400px" or "50vh"
  overlay = "rgba(0,0,0,0.45)",
  showLocationButton = true,
}) => {
  return (
    <header
      className="big-banner"
      style={{ minHeight: height, ["--overlay-color"]: overlay }}
      role="img"
      aria-label={alt}
    >
      {/* Use an <img> for better lazy-loading and SEO; keep it visually hidden for layout fallback */}
      <img
        src={image}
        alt={alt}
        className="big-banner__img"
        loading="lazy"
        decoding="async"
      />

      <div className="big-banner__overlay" />

      <div className="big-banner__content">
        <h1 className="big-banner__title">{title}</h1>
        {subtitle && <p className="big-banner__subtitle">{subtitle}</p>}
        {ctaText && (
          <a className="big-banner__cta" href={ctaHref} aria-label={ctaText}>
            {ctaText}
          </a>
        )}

        {/* See Location button */}
        {showLocationButton && (
          <a
            className="big-banner__cta big-banner__cta--location"
            href="#google-map-section"
            aria-label="See Our Location"
            style={{ marginTop: "10px", display: "inline-block" }}
          >
            See Our Location
          </a>
        )}
      </div>
    </header>
  );
}

export default Banner;