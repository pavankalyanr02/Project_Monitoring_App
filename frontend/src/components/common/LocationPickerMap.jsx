import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, Navigation, Sparkles, Loader2 } from "lucide-react";
import { reverseGeocodeCoordinates } from "../../services/geocodingService";

// Fix Leaflet marker icons for Vite/React bundler
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Inner controller to handle map click events and smooth flyTo on external prop updates
const MapController = ({ position, onLocationChange }) => {
  const map = useMap();

  useMapEvents({
    click(e) {
      if (e.latlng && onLocationChange) {
        onLocationChange(
          parseFloat(e.latlng.lat.toFixed(5)),
          parseFloat(e.latlng.lng.toFixed(5))
        );
      }
    },
  });

  useEffect(() => {
    if (position && position[0] && position[1]) {
      map.flyTo(position, Math.max(map.getZoom(), 12), {
        duration: 1.2,
      });
    }
  }, [position, map]);

  return null;
};

const LocationPickerMap = ({
  latitude,
  longitude,
  onLocationChange,
  cityName = "",
  stateName = "",
  onAddressDetected,
}) => {
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [reverseMsg, setReverseMsg] = useState("");

  const validLat = Number(latitude);
  const validLng = Number(longitude);

  const hasCoords = !isNaN(validLat) && !isNaN(validLng) && validLat !== 0 && validLng !== 0;
  const position = useMemo(() => {
    return hasCoords ? [validLat, validLng] : [20.5937, 78.9629];
  }, [hasCoords, validLat, validLng]);

  const handleFetchAddressFromPin = async () => {
    if (!hasCoords) return;
    try {
      setIsReverseGeocoding(true);
      setReverseMsg("");
      const res = await reverseGeocodeCoordinates(validLat, validLng);
      if (res.success) {
        setReverseMsg(`Detected: ${res.road || res.city || "Location"} (PIN: ${res.pincode || "N/A"})`);
        if (onAddressDetected) {
          onAddressDetected(res);
        }
      } else {
        setReverseMsg("Could not fetch address details for this pin coordinate.");
      }
    } catch (e) {
      setReverseMsg("Reverse lookup unavailable.");
    } finally {
      setIsReverseGeocoding(false);
    }
  };

  const eventHandlers = useMemo(
    () => ({
      dragend(e) {
        const marker = e.target;
        if (marker != null) {
          const latLng = marker.getLatLng();
          if (onLocationChange) {
            onLocationChange(
              parseFloat(latLng.lat.toFixed(5)),
              parseFloat(latLng.lng.toFixed(5))
            );
          }
        }
      },
    }),
    [onLocationChange]
  );

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
          <MapPin size={15} className="text-violet-600" />
          <span>Interactive Project Site Map</span>
        </label>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {hasCoords && onAddressDetected && (
            <button
              type="button"
              onClick={handleFetchAddressFromPin}
              disabled={isReverseGeocoding}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700 hover:bg-violet-100 transition shadow-2xs"
            >
              {isReverseGeocoding ? (
                <Loader2 size={12} className="animate-spin text-violet-600" />
              ) : (
                <Sparkles size={12} className="text-violet-600" />
              )}
              {isReverseGeocoding ? "Detecting Address..." : "Fill Address from Pin"}
            </button>
          )}

          {hasCoords ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 font-mono font-medium text-emerald-700 border border-emerald-200/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {validLat.toFixed(4)}° N, {validLng.toFixed(4)}° E
            </span>
          ) : (
            <span className="text-slate-400">Point on map to set coordinates</span>
          )}
        </div>
      </div>

      {reverseMsg && (
        <div className="rounded-xl bg-violet-50/80 border border-violet-200/70 px-3 py-1.5 text-xs text-violet-800 flex items-center justify-between">
          <span>{reverseMsg}</span>
          <button
            type="button"
            onClick={() => setReverseMsg("")}
            className="text-violet-500 hover:text-violet-700 font-bold ml-2"
          >
            ×
          </button>
        </div>
      )}

      <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-inner">
        <MapContainer
          center={position}
          zoom={hasCoords ? 12 : 5}
          scrollWheelZoom={true}
          className="h-full w-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapController position={position} onLocationChange={onLocationChange} />

          {hasCoords && (
            <Marker
              position={position}
              draggable={true}
              eventHandlers={eventHandlers}
            >
              <Popup>
                <div className="text-xs space-y-1">
                  <p className="font-bold text-slate-800">
                    {cityName ? `${cityName}, ${stateName}` : "Infrastructure Project Site"}
                  </p>
                  <p className="text-slate-500 font-mono">
                    Lat: {validLat.toFixed(5)} | Lng: {validLng.toFixed(5)}
                  </p>
                  <p className="text-violet-600 font-medium text-[11px]">
                    Drag pin to fine-tune exact site location
                  </p>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>

        {/* Floating guidance overlay badge */}
        <div className="absolute bottom-3 left-3 right-3 pointer-events-none z-[1000] flex justify-between items-center">
          <span className="rounded-xl bg-slate-900/80 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-white shadow-md">
            👆 Click anywhere on map or drag pin to pinpoint exact site coordinates
          </span>
        </div>
      </div>
    </div>
  );
};

export default LocationPickerMap;
