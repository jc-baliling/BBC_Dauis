import { stations } from "./stations";
export const featureFlags = { stations: true };
export const showStationListings = featureFlags.stations && stations.length > 0;
