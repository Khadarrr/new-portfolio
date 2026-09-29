"use client";

import { Player } from "./Player";
import { Museum } from "./Museum";
import { Painting } from "./Painting";
import { Sculpture } from "./Sculpture";
import { Decorations } from "./Decorations";
import { Dust } from "./Dust";
import { projects } from "../data/projects";

export function Scene({ playerName = "YOUR NAME" }: { playerName?: string }) {
  return (
    <>
      <Player />
      <Museum />
      <Sculpture name={playerName} />
      <Decorations />
      <Dust count={140} />
      {projects.map((p) => (
        <Painting key={p.id} project={p} />
      ))}
    </>
  );
}