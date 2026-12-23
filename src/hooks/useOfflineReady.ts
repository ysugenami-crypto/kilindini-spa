import { useEffect, useState } from "react";
import { services } from "@/data/services";

export type OfflineStatus = "preparing" | "ready" | "device";

export function useOfflineReady() {
  const [status, setStatus] = useState<OfflineStatus>("preparing");
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const updateOnline = () => setOnline(navigator.onLine);
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);

    try {
      window.localStorage.setItem("kilindini:service-menu", JSON.stringify(services));
    } catch {
      // The service worker still provides offline support if storage is unavailable.
    }

    let active = true;
    const register = async () => {
      if (!("serviceWorker" in navigator)) {
        if (active) setStatus("device");
        return;
      }

      try {
        const registration = await navigator.serviceWorker.register(
          `${import.meta.env.BASE_URL}sw.js`,
          { scope: import.meta.env.BASE_URL },
        );
        const ready = await navigator.serviceWorker.ready;
        (ready.active || registration.active)?.postMessage({ type: "CACHE_MENU" });
        window.localStorage.setItem("kilindini:offline-ready", "true");
        if (active) setStatus("ready");
      } catch {
        // Blob workers are not supported consistently. The real same-origin worker
        // above is primary; this state accurately labels the localStorage fallback.
        if (active) setStatus("device");
      }
    };

    void register();
    return () => {
      active = false;
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  return { status, online };
}
