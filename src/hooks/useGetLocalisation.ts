"use client";

import { useCallback, useState } from "react";

const ERROR_MESSAGES: Record<number, string> = {
  1: "Permission de géolocalisation refusée.",
  2: "Position indisponible.",
  3: "Délai de géolocalisation dépassé.",
};

export type Coords = {
  latitude: number;
  longitude: number;
  accuracy: number;
};

export function useGetLocalisation({
  enableHighAccuracy = true,
  timeout = 10000,
  targetAccuracy = 30,
  maxWait = 8000,
}: PositionOptions & { targetAccuracy?: number; maxWait?: number } = {}) {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getLocation = useCallback((): Promise<Coords | null> => {
    return new Promise((resolve) => {
      if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
        setError("La géolocalisation n'est pas supportée par ce navigateur.");
        resolve(null);
        return;
      }

      setLoading(true);
      setError(null);

      let best: Coords | null = null;
      let finished = false;
      let watchId = 0;
      let timer: ReturnType<typeof setTimeout>;

      const finish = (result: Coords | null) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        navigator.geolocation.clearWatch(watchId);
        if (result) setCoords(result);
        setLoading(false);
        resolve(result);
      };

      timer = setTimeout(() => finish(best), maxWait);

      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const current: Coords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          };
          if (!best || current.accuracy < best.accuracy) best = current;
          if (current.accuracy <= targetAccuracy) finish(current);
        },
        (err) => {
          if (!best) {
            setError(
              ERROR_MESSAGES[err.code] ??
                `Erreur de géolocalisation : ${err.message}`,
            );
          }
          finish(best);
        },
        { enableHighAccuracy, timeout, maximumAge: 0 },
      );
    });
  }, [enableHighAccuracy, timeout, targetAccuracy, maxWait]);

  return { coords, error, loading, getLocation };
}
