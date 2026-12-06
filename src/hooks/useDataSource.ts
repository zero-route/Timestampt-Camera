import { RefObject, useCallback, useRef, useState } from "react";
import { GPSData, ManualFields } from "@/types/location";
import { defaultFields, ManualValue, parseManual } from "@/utils/manualData";

type Applied = ManualValue & { since: number };

export function useDataSource(autoNow: Date, autoGps: GPSData | null, autoLatest: RefObject<GPSData | null>) {
  const [manual, setManual] = useState<Applied | null>(null);
  const manualRef = useRef<Applied | null>(null);

  const now = manual ? new Date(manual.base + (autoNow.getTime() - manual.since)) : autoNow;
  const gps = manual ? manual.gps : autoGps;

  const snapshot = useCallback(() => {
    const current = Date.now();
    const applied = manualRef.current;
    return {
      capturedAt: applied ? new Date(applied.base + (current - applied.since)) : new Date(current),
      gps: applied ? applied.gps : autoLatest.current
    };
  }, [autoLatest]);

  const apply = useCallback((manualMode: boolean, fields: ManualFields): string | null => {
    if (!manualMode) {
      manualRef.current = null;
      setManual(null);
      return null;
    }
    const parsed = parseManual(fields);
    if (typeof parsed === "string") return parsed;
    const next = { ...parsed, since: Math.floor(Date.now() / 1000) * 1000 };
    manualRef.current = next;
    setManual(next);
    return null;
  }, []);

  const fields = manual ? manual.fields : defaultFields(now, gps);

  return { manualMode: manual !== null, now, gps, fields, snapshot, apply };
}
