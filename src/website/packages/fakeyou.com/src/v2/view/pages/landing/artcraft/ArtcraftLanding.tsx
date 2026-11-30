import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faGrid2 } from "@fortawesome/pro-solid-svg-icons";
import "./ArtcraftLanding.scss";

const ARTCRAFT_URL = "https://getartcraft.com";
const UTM = "?utm_source=storyteller.ai&utm_campaign=landing_hero";

// The Crafting Apps lineup, in getartcraft.com/apps order. Slugs (and the
// icon files in public/images/artcraft/apps) derive from the names.
const CRAFTING_APPS = [
  "PhotoCraft",
  "VectorCraft",
  "FilmCraft",
  "LightCraft",
  "PdfCraft",
  "EffectCraft",
  "AniCraft",
  "DesignCraft",
  "FigCraft",
  "TextureCraft",
  "MaterialCraft",
  "SoundCraft",
  "WordCraft",
  "DeckCraft",
  "CADCraft",
  "GridCraft",
  "Craft Anything",
].map((name) => ({ name, slug: name.toLowerCase().replace(" ", "-") }));

// Static pointer page: no embeds or API calls, so nothing here can break.
export default function ArtcraftLanding() {
  return (
    <main className="artcraft-landing">
      <header className="ac-bar">
        <a href={ARTCRAFT_URL + UTM} className="ac-bar-mark" aria-label="ArtCraft">
          <img src="/images/artcraft/artcraft-icon.svg" alt="" />
        </a>
        <span className="ac-hud ac-bar-label">Storyteller.ai → ArtCraft</span>
        <a href={ARTCRAFT_URL + UTM} className="ac-hud ac-bar-cta">
          Visit ArtCraft
        </a>
      </header>

      <div className="ac-rail">
        <div className="ac-eyebrow">
          <span className="ac-tick ac-tick--left" aria-hidden="true" />
          <span className="ac-tick ac-tick--right" aria-hidden="true" />
          <span className="ac-hud">
            01 <span className="ac-faint">/</span> Storyteller.ai has moved
          </span>
          <span className="ac-hud ac-faint ac-eyebrow-note">
            Seventeen apps · Open source · Pure Rust
          </span>
        </div>

        <section className="ac-hero">
          <div className="ac-copy">
            <h1 className="ac-title">
              Storyteller is now <span className="ac-accent">ArtCraft</span>.
            </h1>
            <p className="ac-lede">
              We build the Crafting Apps: seventeen native, open-source apps for
              image editing, vector, video, photography, motion graphics,
              layout, audio, documents and more. Built in Rust, free to use.
            </p>

            <div className="ac-actions">
              <a
                href={`${ARTCRAFT_URL}/apps${UTM}`}
                className="ac-btn ac-btn--primary"
              >
                <FontAwesomeIcon icon={faGrid2} />
                Explore Crafting Apps
              </a>
              <a href={ARTCRAFT_URL + UTM} className="ac-btn">
                Go to ArtCraft
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>

            <p className="ac-note">
              Looking for AI images and video?{" "}
              <a href={`${ARTCRAFT_URL}/studio${UTM}`}>See ArtCraft Studio</a>.
            </p>

            <Link to="/legacy" className="ac-legacy">
              View the legacy Storyteller site
            </Link>
          </div>

          <nav className="ac-apps" aria-label="Crafting Apps">
            {CRAFTING_APPS.map(({ name, slug }, i) => (
              <a
                key={slug}
                href={`${ARTCRAFT_URL}/apps/${slug}${UTM}`}
                className="ac-app"
                style={{ "--i": i } as React.CSSProperties}
              >
                <img
                  src={`/images/artcraft/apps/${slug}.webp`}
                  alt=""
                  width={80}
                  height={80}
                />
                <span>{name}</span>
              </a>
            ))}
          </nav>
        </section>

        <footer className="ac-strip ac-hud ac-faint">
          <span>Open source on GitHub</span>
          <span>macOS · Windows · Linux</span>
          <span>No subscription required</span>
        </footer>
      </div>
    </main>
  );
}
