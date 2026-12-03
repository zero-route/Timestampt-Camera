import { useCallback, useEffect, useRef, useState } from "react";
import * as Location from "expo-location";
import { GPSData } from "@/types/location";
import { getCurrentGPS, requestLocationPermission, reverseGeocode } from "@/services/locationService";

export function useLocation() {
  const [gps, setGps] = useState<GPSData | null>(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [status, setStatus] = useState("Mengaktifkan GPS...");
  const lastAddressUpdate = useRef(0);

  const updateAddress = useCallback(async (latitude: number, longitude: number) => {
    const now = Date.now();
    if (now - lastAddressUpdate.current < 30000) return;
    lastAddressUpdate.current = now;
    const address = await reverseGeocode(latitude, longitude);
    setGps((current) => current ? { ...current, address } : current);
  }, []);

  useEffect(() => {
    let subscription: Location.LocationSubscription | null = null;
    let mounted = true;

    (async () => {
      const granted = await requestLocationPermission();
      if (!mounted) return;
      setPermissionGranted(granted);
      if (!granted) {
        setStatus("Izin lokasi belum diberikan");
        return;
      }

      const initial = await getCurrentGPS();
      if (initial && mounted) {
        setGps(initial);
        setStatus("GPS aktif");
        void updateAddress(initial.latitude, initial.longitude);
      }

      subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, timeInterval: 3000, distanceInterval: 3 },
        (position) => {
          if (!mounted) return;
          setGps((current) => ({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            capturedAt: position.timestamp,
            address: current?.address || "Mencari alamat..."
          }));
          setStatus("GPS aktif");
          void updateAddress(position.coords.latitude, position.coords.longitude);
        }
      );
    })();

    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, [updateAddress]);

  return { gps, permissionGranted, status };
}
