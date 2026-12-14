"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Map as MLMap, Marker, type GeoJSONSource, type LngLatLike } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { cn } from "@/lib/utils";

/** Parkhurst, Johannesburg: the default view when there is no GPS yet. */
export const JOBURG: [number, number] = [28.0175, -26.1395];

const styleFor = (theme?: string) => `https://tiles.openfreemap.org/styles/${theme === "light" ? "positron" : "dark"}`;

type Props = {
  className?: string;
  center?: [number, number];
  zoom?: number;
  /** Walk route as [lng, lat] points, drawn as a line. */
  route?: [number, number][];
  /** Where the walker is now. */
  marker?: [number, number];
  /** Keep the map centred on the marker as it moves. */
  follow?: boolean;
  interactive?: boolean;
  label?: string;
};

function drawRoute(map: MLMap, route: [number, number][]) {
  const data = { type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: route } };
  const src = map.getSource("route") as GeoJSONSource | undefined;
  if (src) return src.setData(data);
  map.addSource("route", { type: "geojson", data });
  map.addLayer({ id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#C8F169", "line-width": 5 } });
}

/** A real street map (OpenStreetMap data via OpenFreeMap), matched to dark or light mode. */
export function RealMap({ className, center = JOBURG, zoom = 15, route, marker, follow, interactive = true, label = "Map" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const pin = useRef<Marker | null>(null);
  const { resolvedTheme } = useTheme();
  const routeRef = useRef(route);
  useEffect(() => { routeRef.current = route; }, [route]);

  useEffect(() => {
    if (!box.current) return;
    const m = new MLMap({ container: box.current, style: styleFor(resolvedTheme), center: center as LngLatLike, zoom, interactive, attributionControl: { compact: true } });
    m.on("style.load", () => routeRef.current?.length && drawRoute(m, routeRef.current));
    map.current = m;
    return () => { m.remove(); map.current = null; pin.current = null; };
    // The map is created once; later prop changes are applied below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { map.current?.setStyle(styleFor(resolvedTheme)); }, [resolvedTheme]);

  useEffect(() => {
    const m = map.current;
    if (m?.isStyleLoaded() && route?.length) drawRoute(m, route);
  }, [route]);

  useEffect(() => {
    const m = map.current;
    if (!m || !marker) return;
    if (!pin.current) {
      const el = document.createElement("div");
      el.className = "size-4 rounded-full border-[3px] border-white bg-[#A98BFF] shadow-[0_0_0_6px_rgba(169,139,255,0.35)]";
      pin.current = new Marker({ element: el }).setLngLat(marker).addTo(m);
    } else pin.current.setLngLat(marker);
    if (follow) m.jumpTo({ center: marker });
  }, [marker, follow]);

  return <div ref={box} role="img" aria-label={label} className={cn("w-full bg-map", className)} />;
}
