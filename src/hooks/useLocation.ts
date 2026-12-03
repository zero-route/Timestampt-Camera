import { useEffect, useRef, useState } from "react";
import * as Location from "expo-location";
import { GPSData } from "@/types/location";
import { getCurrentGPS, reverseGeocode, toGPSData } from "@/services/locationService";
import { distanceMeters } from "@/utils/coordinateFormatter";

const GEOCODE_INTERVAL = 5000;
const GEOCODE_DISTANCE = 15;
const ADDRESS_VALID_DISTANCE = 100;

type GeocodeState = {
  point: GPSData | null;
  address: string[];
  time: number;
  busy: boolean;
};

export function useLocation() {
  const [gps, setGps] = useState<GPSData | null>(null);
  const latest = useRef<GPSData | null>(null);
  const geocode = useRef<GeocodeState>({ point: null, address: [], time: 0, busy: false });

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let mounted = true;

    const publish = (data: GPSData) => {
      const { point, address } = geocode.current;
      const valid = point !== null && distanceMeters(point, data) <= ADDRESS_VALID_DISTANCE;
      const next = { ...data, address: valid ? address : [] };
      latest.current = next;
      setGps(next);
    };

    const updateAddress = async (data: GPSData) => {
      const state = geocode.current;
      const recent = Date.now() - state.time < GEOCODE_INTERVAL;
      const near =
        state.address.length > 0 && state.point !== null && distanceMeters(state.point, data) < GEOCODE_DISTANCE;
      if (state.busy || recent || near) return;
      state.busy = true;
      state.time = Date.now();
      const address = await reverseGeocode(data.latitude, data.longitude);
      state.busy = false;
      if (mounted && address.length > 0) {
        state.point = data;
        state.address = address;
        publish(latest.current ?? data);
      }
    };

    const update = (data: GPSData) => {
      if (!mounted) return;
      publish(data);
      void updateAddress(data);
    };

    const start = async () => {
      try {
        await Location.enableNetworkProviderAsync();
      } catch (error) {
        console.warn(error);
      }
      const initial = await getCurrentGPS();
      if (initial && !latest.current) update(initial);
      const watcher = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 500, distanceInterval: 0 },
        (position) => update(toGPSData(position))
      );
      if (mounted) subscription = watcher;
      else watcher.remove();
    };

    start().catch((error) => console.warn(error));

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, []);

  return { gps, latest };
}
