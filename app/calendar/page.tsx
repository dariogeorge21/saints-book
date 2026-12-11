import React from "react";
import { getAllSaints } from "@/lib/content-server";
import { CalendarClient } from "./calendar-client";

export default async function FeastCalendarPage() {
  const saints = await getAllSaints();
  return <CalendarClient saints={saints} />;
}
