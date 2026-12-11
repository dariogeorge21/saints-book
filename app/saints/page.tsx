import React from "react";
import { getAllSaints } from "@/lib/content-server";
import { AllSaintsClient } from "./saints-client";

export default async function AllSaintsPage() {
  const saints = await getAllSaints();
  return <AllSaintsClient saints={saints} />;
}
