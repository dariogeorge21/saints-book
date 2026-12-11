import React from "react";
import { getAllSaints } from "@/lib/content-server";
import { SettingsClient } from "./settings-client";

export default async function SettingsPage() {
  const saints = await getAllSaints();
  const sampleSaint = saints[1] || saints[0];
  return <SettingsClient sampleSaint={sampleSaint} />;
}
