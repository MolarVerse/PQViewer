import type { RdfAnalysisResult } from "../api";
import type { MeasurementComparisonDefinition } from "../measurementSeries";
import type { PlotShelfData } from "../trajectoryStudy";
import type { DisplaySeries } from "../types";
import { displayUnit, formatNumber } from "./format";

export type RdfPlotContext = {
  requestId: number;
  referenceLabel: string;
  targetLabel: string;
};

export function comparisonPlaceholder(
  definitions: readonly MeasurementComparisonDefinition[],
  frameCount: number,
  requestId: number,
): PlotShelfData {
  const xValues = Array.from({ length: frameCount }, (_, index) => index + 1);
  return {
    requestId,
    kind: "comparison",
    title: "Measurement comparison",
    xLabel: "Frame",
    yLabel: definitions[0]?.selections.length === 2 ? "Distance" : "Angle",
    yUnit: definitions[0]?.selections.length === 2 ? "Å" : "°",
    xValues,
    frameIndices: xValues.map((_, index) => index),
    lines: definitions.map((definition) => ({
      id: definition.id,
      label: definition.label ?? definition.id,
      values: xValues.map(() => null),
      selection: definition.selections,
      minimumImage: definition.minimumImage,
    })),
    loadedCount: 0,
    totalCount: frameCount,
    complete: false,
  };
}

export function propertyPlotData(
  series: DisplaySeries,
  frameCount: number,
  requestId: number,
): PlotShelfData {
  return {
    requestId,
    kind: "property",
    title: series.label,
    xLabel: "Frame",
    yLabel: series.label,
    yUnit: displayUnit(series.unit),
    xValues: Array.from({ length: frameCount }, (_, index) => index + 1),
    frameIndices: Array.from({ length: frameCount }, (_, index) => index),
    lines: [{
      id: series.name,
      label: series.label,
      values: series.values,
    }],
    loadedCount: frameCount,
    totalCount: frameCount,
    complete: true,
  };
}

export function rdfPlaceholder(
  view: "rdf" | "coordination",
  context: RdfPlotContext,
): PlotShelfData {
  const coordination = view === "coordination";
  return {
    requestId: context.requestId,
    kind: "rdf",
    title: `${coordination ? "Coordination" : "Pair distribution"} · ${pairSelectionPlotLabel(context.referenceLabel)} → ${pairSelectionPlotLabel(context.targetLabel)}`,
    xLabel: "Radius",
    xUnit: "Å",
    yLabel: coordination ? "N(r)" : "g(r)",
    yFloor: 0,
    xValues: [],
    lines: [{
      id: coordination ? "coordination" : "rdf",
      label: coordination ? "N(r)" : "g(r)",
      values: [],
    }],
    loadedCount: 0,
    totalCount: 0,
    complete: false,
  };
}

export function rdfPlotData(
  result: RdfAnalysisResult,
  view: "rdf" | "coordination",
  context: RdfPlotContext,
): PlotShelfData {
  const coordination = view === "coordination";
  const xValues = coordination
    ? result.coordinationRadius
    : result.radiusCenters;
  const values = coordination ? result.coordination : result.gR;
  return {
    requestId: context.requestId,
    kind: "rdf",
    title: `${coordination ? "Coordination" : "Pair distribution"} · ${pairSelectionPlotLabel(context.referenceLabel)} → ${pairSelectionPlotLabel(context.targetLabel)}`,
    xLabel: "Radius",
    xUnit: displayUnit(result.radiusUnit),
    yLabel: coordination ? "N(r)" : "g(r)",
    yFloor: 0,
    yUnit: displayAnalysisUnit(
      coordination ? result.coordinationUnit : result.rdfUnit,
    ),
    context: rdfSamplingContext(result),
    xValues,
    lines: [{
      id: coordination ? "coordination" : "rdf",
      label: coordination ? "N(r)" : "g(r)",
      values,
    }],
    loadedCount: values.length,
    totalCount: values.length,
    complete: true,
  };
}

function rdfSamplingContext(result: RdfAnalysisResult): string {
  const radiusUnit = displayUnit(result.radiusUnit) ?? result.radiusUnit;
  return [
    `${result.frameRange.count.toLocaleString()} frames`,
    `${result.referenceIndices.length.toLocaleString()}×${result.targetIndices.length.toLocaleString()} atoms`,
    `Δr ${formatNumber(result.deltaR)} ${radiusUnit}`,
    `r max ${formatNumber(result.rMax)} ${radiusUnit}`,
  ].join(" · ");
}

function displayAnalysisUnit(unit: string | undefined): string | undefined {
  const normalized = unit?.trim().toLowerCase();
  return normalized && !["1", "dimensionless", "unitless"].includes(normalized)
    ? displayUnit(unit)
    : undefined;
}

function pairSelectionPlotLabel(label: string): string {
  const match = /^All (.+) atoms$/.exec(label);
  return match?.[1] ?? label;
}
