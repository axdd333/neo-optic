import Image from "next/image";
import { home } from "@/content";
import { AquaWindow } from "./AquaWindow";

export function HomeHero() {
  const { hero } = home;
  return (
    <AquaWindow id="top" title="Optic — Early access">
      <div className="optics">
        <div className="optics-copy">
          <h1>{hero.title}</h1>
          <p>{hero.body}</p>
          <div className="optics-actions">
            <a className="btn" href={hero.primary.href}>{hero.primary.text}</a>
            <a href={hero.secondary.href}>{hero.secondary.text}</a>
          </div>
        </div>
        <Image className="optics-image" src="/images/aqua/optics.webp" alt="" width={680} height={434} preload />
      </div>
    </AquaWindow>
  );
}
