import EmblaCarousel from "@/components/EmblaCarousel";
import { EmblaOptionsType } from 'embla-carousel'

import { PixelArtIconsBox, WebIcon } from "@/icons";
import Link from "next/link";

export default function ParadoxCreaturesProjectPage() {

  return (
    <div className="projectPage">
      <h1>Paradox Creatures</h1>
      <h4>Harnessing the Paradoxian Omniverse into a navigatable webpage.</h4>
      <h4 style={{ color: "#bcbcbc", textAlign: "center", fontStyle: "italic" }}>Paradoxian Omniverse Client Work & Web Worldbuilding</h4>
      <p>
        <strong>Mathew Powers’ Paradoxian Omniverse project</strong> previously had no web presence; a small team and I worked with Powers to create a custom wordpress site for him, providing a custom website to effectively showcase the Paradoxian Omniverse project and the many creatures within it.
      </p>

      <hr />
      <div
        style={{
          display: "flex",
          gap: 9,
          justifyContent: "space-evenly",
          maxWidth: 400,
          margin: "0 auto",
        }}>
        <Link target="_blank" className="Link" href={"https://paradoxcreatures.studio/"}>
          <WebIcon />
          Open webpage
        </Link>
      </div>

      <hr />
      <EmblaCarousel options={{ loop: true }} slides={[{ src: "/showcase/ParadoxCreaturesHomepage12-1-2026.png", alt: "Screenshot of the Paradox Creatures homepage" }, { src: "/paradoxcreatures/powersheadshot.webp", alt: "Mathew Powers in his office holding Paradox Creatures book #5." }]} />

      <hr />
      <h2>Key Features</h2>

      <ul style={{ marginBottom: "14px" }} className="customLiIcon">
        <li><PixelArtIconsBox />Custom Wordpress Plugin for Creature Search & Filter Page</li>
        <li><PixelArtIconsBox />Custom post type </li>
        <li><PixelArtIconsBox />Creature community building!</li>
      </ul>
      <hr />

      <h2>Technology Stack</h2>
      <ul>
        <li>
          <strong>Frontend:</strong> Wordpress
        </li>
        <li>
          <strong>Backend:</strong> PHP
        </li>
      </ul>
      <br />

      <hr />

      <h2>Long-Term Vision</h2>
      <p>
        It is a digital extension of the Paradoxian Omniverse, providing a platform for exploration, community, and interaction with the vast array of creatures and content within the Omniverse. The Paradox Creatures webpage was created to be a central hub for people to engage with the Omniverse digitally. Paradox intends to cultivate community-creature-building to{" "}
        <strong>share the joy of creation</strong>.
      </p>
      <hr />

      <h2>Team</h2>
      <p>The Paradox Creatures team consisted of Apollo (me), Ethan Houser, and Lilith Turner.</p>
      <p>Paradox Creatures is created and managed by Mathew Powers.</p>
    </div>
  );
}
