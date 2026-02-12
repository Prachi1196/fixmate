import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

// Replace with your Mapbox access token
const MAPBOX_ACCESS_TOKEN = "YOUR_MAPBOX_ACCESS_TOKEN_HERE";

const LocationGlobe = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    mapboxgl.accessToken = MAPBOX_ACCESS_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/navigation-night-v1",
      center: [78.9629, 20.5937], // India center
      zoom: 2,
      projection: "globe",
      touchZoomRotate: true,
      dragRotate: true,
    });

    mapRef.current = map;

    map.on("style.load", () => {
      map.setFog({
        color: "rgb(10, 10, 30)",
        "high-color": "rgb(20, 10, 50)",
        "horizon-blend": 0.08,
        "space-color": "rgb(5, 5, 15)",
        "star-intensity": 0.6,
      });
    });

    // Globe ↔ Mercator transition
    map.on("zoom", () => {
      const zoom = map.getZoom();
      const currentProjection = map.getProjection()?.name;
      if (zoom > 4 && currentProjection === "globe") {
        map.setProjection("mercator");
      } else if (zoom <= 4 && currentProjection === "mercator") {
        map.setProjection("globe");
      }
    });

    // Capture center on move end
    map.on("moveend", () => {
      const center = map.getCenter();
      console.log("Map center:", { lat: center.lat, lng: center.lng });
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="w-full flex justify-center px-4 py-12">
      <div className="relative max-w-4xl w-full h-[500px] rounded-3xl overflow-hidden ring-2 ring-primary/20 shadow-[0_0_40px_-10px_hsl(245_75%_65%/0.3)] bg-slate-950">
        {/* Headline overlay */}
        <div className="absolute top-6 left-0 right-0 z-20 text-center pointer-events-none">
          <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
            Service Location
          </h2>
        </div>

        {/* Map container */}
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* Fixed center pin */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="relative flex flex-col items-center">
            {/* Glow effect */}
            <div className="absolute -inset-3 rounded-full bg-primary/30 blur-xl animate-pulse-slow" />
            <MapPin
              className="relative text-primary drop-shadow-[0_0_12px_hsl(245_75%_65%/0.8)]"
              size={40}
              fill="hsl(245 75% 65%)"
              strokeWidth={1.5}
            />
            {/* Shadow dot beneath pin */}
            <div className="w-3 h-1 rounded-full bg-primary/40 blur-[2px] mt-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationGlobe;
