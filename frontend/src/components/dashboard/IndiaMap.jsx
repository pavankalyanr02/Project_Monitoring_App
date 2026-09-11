import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons for Vite/React
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const IndiaMap = ({ projects = [] }) => {
  const indiaCenter = [22.5937, 78.9629];

  return (
    <div className="h-[500px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      
      <div className="border-b border-slate-200 px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-500">
          Geographic Monitoring
        </p>

        <h2 className="mt-1 text-lg font-semibold text-slate-800">
          Project Locations
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Monitor projects across India.
        </p>
      </div>

      <div className="h-[420px]">
        <MapContainer
          center={indiaCenter}
          zoom={5}
          scrollWheelZoom={true}
          className="h-full w-full"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {projects.map((project) => (
            <Marker
              key={project.id}
              position={[
                project.latitude,
                project.longitude,
              ]}
            >
              <Popup>
                <div className="min-w-[180px]">
                  <h3 className="mb-2 font-semibold text-slate-800">
                    {project.name}
                  </h3>

                  <div className="space-y-1 text-sm text-slate-600">
                    <p>
                      <strong>State:</strong> {project.state}
                    </p>

                    <p>
                      <strong>City:</strong> {project.city}
                    </p>

                    <p>
                      <strong>Status:</strong> {project.status}
                    </p>

                    <p>
                      <strong>Progress:</strong> {project.progress}%
                    </p>

                    <p>
                      <strong>Risk:</strong> {project.riskLevel}
                    </p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default IndiaMap;