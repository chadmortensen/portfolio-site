import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button, SectionHeader } from "@/components/ds";
import { MapPreview, useMapData, useThemeGroups } from "./MapPreview";

const CASE_STUDY = "/work/chad-mapped-ai-design-process";

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 42 36" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** The home page introduction to "Chad, mapped": a short intro over a still of the map with every story labelled. */
export function MappedIntro({ buttons }: { buttons: ReactNode }) {
  const groups = useThemeGroups(useMapData());
  return (
    <>
      <SectionHeader
        className="mb-0"
        eyebrow="An experiment · work in progress"
        title={
          <>
            <span className="sr-only">Experience: </span>My career, as a map of stories
          </>
        }
        description="My case studies go deep on a few projects and my résumé covers the titles. The map holds the rest: real stories from 13+ years of leading design teams, each tied to the themes that keep coming up."
        width="2xl"
        descriptionClassName="px-4 text-balance"
      />
      <div className="col-span-12 mx-auto w-full max-w-[1160px]">
        <div className="mi-panel mi-window">
          {/* Phones get the same labelled map, scaled down to fit. */}
          <MapPreview groups={groups} />
          <span className="mi-note bottom-6 left-8 hidden lg:flex" aria-hidden="true">
            each dot is a story
            <Arrow d="M4 30C18 30 28 22 32 8M32 8l-5 3M32 8l1 6" />
          </span>
          <div className="mi-window-cta">
            <Button asChild>
              <Link to="/chad-mapped?view=theme" data-track-label="Mapped intro: open map">Open the map</Link>
            </Button>
          </div>
        </div>
        <p className="mt-6 text-center text-body text-text-secondary text-balance px-4">
          I built it with an AI-native process, from interviews and synthesis to a working map in code.{" "}
          <Link to={CASE_STUDY} className="whitespace-nowrap text-accent-blue underline underline-offset-4 hover:no-underline" data-track-label="Mapped intro: case study">
            How I built it
          </Link>
        </p>
        <div className="mt-8">{buttons}</div>
      </div>
    </>
  );
}
