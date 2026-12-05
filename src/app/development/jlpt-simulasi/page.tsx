"use client";

import { JlptSimulationRunner } from "@/components/jlpt/JlptSimulationRunner";
import { useProgress } from "@/context/ProgressContext";
import { JLPTLevelCode } from "@/data/jlpt/Simulasi_Ujian/jlptSimulationGenerator";

export default function JlptSimulationIndexPage() {
  const { progress } = useProgress();
  const initialLevel = ((progress.selectedCourse || "n5").toUpperCase() as JLPTLevelCode);
  return <JlptSimulationRunner initialLevel={initialLevel} />;
}
