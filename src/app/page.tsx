import type { Metadata } from "next";
import { Aboard } from "@/components/Aboard";
import { Crew } from "@/components/Crew";
import { DepartureHero } from "@/components/DepartureHero";
import { Departures } from "@/components/Departures";
import { Fleet } from "@/components/Fleet";
import { GiveUp } from "@/components/GiveUp";
import { Price } from "@/components/Price";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <DepartureHero />
      <GiveUp />
      <Aboard />
      <Fleet />
      <Departures />
      <Crew />
      <Price />
    </>
  );
}
