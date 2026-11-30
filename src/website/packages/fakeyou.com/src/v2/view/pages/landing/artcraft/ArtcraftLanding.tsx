import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/pro-solid-svg-icons";
import "./ArtcraftLanding.scss";

// Primary destination — the team has moved to ArtCraft.
const ARTCRAFT_URL =
  "https://getartcraft.com/?utm_source=storyteller.ai&utm_campaign=landing_hero";

// Static pointer page: no embeds or API calls, so nothing here can break.
export default function ArtcraftLanding() {
  return (
    <main className="artcraft-landing">
      <div className="artcraft-glow" aria-hidden="true" />

      <a href={ARTCRAFT_URL} className="artcraft-logo">
        <img
          src="/images/artcraft/artcraft-logo.png"
          alt="ArtCraft"
          width={148}
          height={26}
        />
      </a>

      <div className="artcraft-hero">
        <span className="artcraft-pill">Storyteller.ai has moved</span>

        <h1 className="artcraft-title">
          We're now <span className="artcraft-underline">ArtCraft</span>.
        </h1>

        <p className="artcraft-subtitle">
          An open desktop and web app for AI video and images, with 3D scene
          building to get the exact shot you want.
        </p>

        <a href={ARTCRAFT_URL} className="artcraft-cta">
          Go to ArtCraft
          <FontAwesomeIcon icon={faArrowRight} />
        </a>

        <Link to="/legacy" className="artcraft-legacy-link">
          View the legacy site
        </Link>
      </div>
    </main>
  );
}
