/** Contract every universe module implements. */
export interface UniverseModule {
  id: string;
  name: string;
  summaryKey: "gachiakutaSummary" | "hunterXHunterSummary" | "bleachSummary" | "fireForceSummary" | "avatarSummary" | "soloLevelingSummary";
}
