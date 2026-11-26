
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet marker icons for Vite/React
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const IndiaMap = ({ projects = [] }) => {
  const indiaCenter = [22.5937, 78.9629];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-6 py-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
          Geographic Monitoring
        </p>

        <h2 className="mt-1 text-lg font-bold text-slate-900">
          Project Locations
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Monitor project distribution and locations across India.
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
                <div className="min-w-[190px] space-y-2">
                  <h3 className="border-b border-slate-100 pb-2 font-bold text-slate-900">
                    {project.name}
                  </h3>

                  <div className="space-y-1.5 text-sm text-slate-600">
                    <p>
                      <strong className="text-slate-800">State:</strong>{" "}
                      {project.state}
                    </p>

                    <p>
                      <strong className="text-slate-800">City:</strong>{" "}
                      {project.city}
                    </p>

                    <p>
                      <strong className="text-slate-800">Status:</strong>{" "}
                      {project.status}
                    </p>

                    <p>
                      <strong className="text-slate-800">Progress:</strong>{" "}
                      <span className="font-semibold text-blue-700">
                        {project.progress}%
                      </span>
                    </p>

                    <p>
                      <strong className="text-slate-800">Risk:</strong>{" "}
                      {project.riskLevel}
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
