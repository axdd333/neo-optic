"use client";

import Image from "next/image";
import { useState } from "react";
import { AquaWindow } from "./AquaWindow";

const stories = [
  {
    image: "daniel", alt: "Daniel holding his camera at a demonstration.",
    title: "The missing byline",
    text: "The photos show Daniel at three protests. The articles he wrote for the student paper have disappeared from the web.",
    finding: "The photos still appear under Daniel’s name. His portfolio links to three missing pages. He can ask the paper for the new links and add them beside the photos.",
  },
  {
    image: "pantry", alt: "A volunteer working on a laptop in a food pantry.",
    title: "The app nobody saw",
    text: "Maya listed a year of volunteer work at the campus food pantry. She left out the part where she built its inventory system.",
    finding: "Her résumé says “volunteer.” The pantry’s public project page credits her as the developer. A link from her résumé would let a recruiter see the software she shipped.",
  },
  {
    image: "journal", alt: "A filmmaker’s notes, camera and film negatives.",
    title: "The old screen name",
    text: "Sam used a pen name on a film forum for ten years. One post links to a portfolio he signed with his real name.",
    finding: "The same portfolio link appears in Sam’s public forum post and his professional bio. He can review the post and decide whether he wants those identities connected.",
  },
];

export function StoryViewer() {
  const [index, setIndex] = useState(0);
  const [showFinding, setShowFinding] = useState(false);
  const story = stories[index]!;
  function step(delta: number) {
    setIndex(i => (i + delta + stories.length) % stories.length);
    setShowFinding(false);
  }
  return (
    <AquaWindow id="stories" title="Why it matters">
      <div className="story-viewer" role="group" aria-roledescription="carousel" aria-label="Illustrative cases">
        <div className="story-photo">
          <Image src={`/images/aqua/${story.image}.webp`} width={684} height={318} alt={story.alt} />
        </div>
        <div className="story-copy">
          <div aria-live="polite" aria-atomic="true">
            <h2>{story.title}</h2>
            <p id="story-text">{showFinding ? story.finding : story.text}</p>
          </div>
          <button type="button" className="story-action" aria-controls="story-text"
            onClick={() => setShowFinding(!showFinding)}>
            {showFinding ? "Back to the story" : "See what Optic found"}
            <span aria-hidden="true" className={showFinding ? "is-back" : undefined}>
              <svg viewBox="0 0 24 24"><path d="M6.5 12h10M12 7l5 5-5 5" /></svg>
            </span>
          </button>
          <div className="story-controls">
            <button type="button" aria-label="Previous story" onClick={() => step(-1)}>◀</button>
            <button type="button" aria-label="Next story" onClick={() => step(1)}>▶</button>
            <span>{index + 1} of {stories.length}</span>
          </div>
        </div>
      </div>
    </AquaWindow>
  );
}
