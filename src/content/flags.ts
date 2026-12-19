import { stations } from "./stations";
export const featureFlags = { stations: false };
export const showStations = featureFlags.stations && stations.length > 0;
