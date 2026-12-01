import "server-only";

export const long = process.env.VALIDED_LONGITUDE;
export const lat = process.env.VALIDED_LATITUDE;

export const MAX_DISTANCE_METERS = 150;
export const MAX_ACCURACY_METERS = 150;

export function getSector() {
  const latitude = parseFloat(process.env.VALIDED_LATITUDE ?? "");
  const longitude = parseFloat(process.env.VALIDED_LONGITUDE ?? "");

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("VALIDED_LATITUDE / VALIDED_LONGITUDE sont invalides.");
  }
  return { latitude, longitude };
}
