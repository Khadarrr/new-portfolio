"use client";

import { Player } from "./Player";
import { Museum } from "./Museum";
import { Painting } from "./Painting";
import { Sculpture } from "./Sculpture";
import { Decorations } from "./Decorations";
import { Dust } from "./Dust";
import { AboutWall } from "./AboutWall";
import { projects } from "../data/projects";

export function Scene({ playerName = "YOUR NAME" }: { playerName?: string }) {
  return (
    <>
      <Player />
      <Museum />
      <Sculpture name={playerName} />
      <Decorations />
      <Dust count={60} />
      <AboutWall
        name="Khadar Hashi"
        role="Developer · Designer"
        bio="I build interactive experiences for the web — places you can walk through, feel, and remember. Currently working across 3D, AI, and design systems."
        location="Oslo · Available for work"
        portraitUrl="../projects/portrait.jpg"
      />
      {projects.map((p) => (
        <Painting key={p.id} project={p} />
      ))}
    </>
  );
}