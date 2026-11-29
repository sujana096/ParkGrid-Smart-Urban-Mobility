import { useEffect, useState } from "react";
import {
  MapPin,
  Car,
  Plus,
  Loader2,
} from "lucide-react";
import api from "../services/api";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function MapController({ selectedZone }) {
  const map = useMap();

  useEffect(() => {
    if (
      selectedZone &&
      selectedZone.latitude &&
      selectedZone.longitude
    ) {
      map.setView(
        [selectedZone.latitude, selectedZone.longitude],
        14
      );
    }
  }, [selectedZone, map]);

  return null;
}

function AdminParking() {
  const [zones, setZones] = useState([]);
  const [slots, setSlots] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState(null);

  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    name: "",
    location: "",
    totalSlots: "",
    latitude: "",
    longitude: "",
  });

  useEffect(() => {
    loadZones();
  }, []);

  const loadZones = async () => {
    try {
      const response = await api.get(
        "http://localhost:8082/api/parking/zones"
      );

      setZones(response.data || []);

      if (response.data && response.data.length > 0) {
        setSelectedZone(response.data[0]);
      }
    } catch (error) {
      console.error("Unable to load parking zones:", error);
    } finally {
      setLoading(false);
    }
  };

  const viewSlots = async (zoneId) => {
    try {
      const response = await api.get(
        `http://localhost:8082/api/parking/zones/${zoneId}/slots`
      );

      setSlots((previous) => ({
        ...previous,
        [zoneId]: response.data || [],
      }));
    } catch (error) {
      console.error("Unable to load slots:", error);
    }
  };

  const createZone = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.location ||
      !form.totalSlots
    ) {
      alert("Fill all required fields.");
      return;
    }

    try {
      await api.post(
        "http://localhost:8082/api/parking/zones",
        {
          name: form.name,
          location: form.location,
          totalSlots: Number(form.totalSlots),
          latitude: form.latitude
            ? Number(form.latitude)
            : null,
          longitude: form.longitude
            ? Number(form.longitude)
            : null,
        }
      );

      setForm({
        name: "",
        location: "",
        totalSlots: "",
        latitude: "",
        longitude: "",
      });

      setShowAdd(false);

      await loadZones();

      alert("Parking zone created successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to create parking zone.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f5f0] flex items-center justify-center">
        <Loader2 size={30} className="animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-6 lg:px-10 py-10">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              ADMINISTRATION
            </p>

            <h1 className="text-4xl font-semibold mt-2">
              Parking management
            </h1>

            <p className="text-neutral-500 mt-2">
              Manage parking zones, locations and slot capacity.
            </p>
          </div>

          <button
            onClick={() => setShowAdd(true)}
            className="bg-black text-white px-5 py-3 rounded-xl flex items-center gap-2 text-sm font-medium"
          >
            <Plus size={17} />
            Add parking zone
          </button>

        </div>

        {/* MAP */}
        <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden mt-10">

          <div className="p-6 border-b border-neutral-100">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center">
                <MapPin size={19} />
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Parking locations
                </h2>

                <p className="text-sm text-neutral-500 mt-1">
                  Live map of all ParkGrid parking zones.
                </p>
              </div>

            </div>

          </div>

          <div className="h-[450px]">

            <MapContainer
              center={[17.7231, 83.3012]}
              zoom={12}
              scrollWheelZoom={true}
              className="h-full w-full"
            >

              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController
                selectedZone={selectedZone}
              />

              {zones
                .filter(
                  (zone) =>
                    zone.latitude !== null &&
                    zone.longitude !== null &&
                    zone.latitude !== undefined &&
                    zone.longitude !== undefined
                )
                .map((zone) => (

                  <Marker
                    key={zone.id}
                    position={[
                      Number(zone.latitude),
                      Number(zone.longitude),
                    ]}
                    eventHandlers={{
                      click: () => {
                        setSelectedZone(zone);
                      },
                    }}
                  >

                    <Popup>

                      <div className="min-w-[190px]">

                        <p className="font-semibold text-base">
                          {zone.name}
                        </p>

                        <p className="text-sm text-neutral-500 mt-1">
                          {zone.location}
                        </p>

                        <p className="text-sm mt-2">
                          <strong>
                            {zone.totalSlots}
                          </strong>{" "}
                          total slots
                        </p>

                        <button
                          onClick={() => {
                            setSelectedZone(zone);
                            viewSlots(zone.id);
                          }}
                          className="bg-black text-white rounded-lg px-3 py-2 text-xs mt-3 w-full"
                        >
                          View slots
                        </button>

                      </div>

                    </Popup>

                  </Marker>

                ))}

            </MapContainer>

          </div>

        </div>

        {/* PARKING ZONES */}
        <div className="mt-10">

          <div className="flex items-end justify-between">

            <div>
              <h2 className="text-2xl font-semibold">
                Parking zones
              </h2>

              <p className="text-sm text-neutral-500 mt-1">
                {zones.length} active parking locations
              </p>
            </div>

          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">

            {zones.map((zone) => {

              const zoneSlots = slots[zone.id] || [];

              const availableSlots = zoneSlots.filter(
                (slot) => slot.status === "AVAILABLE"
              ).length;

              return (
                <div
                  key={zone.id}
                  className={`bg-white border rounded-2xl p-6 transition ${
                    selectedZone?.id === zone.id
                      ? "border-black"
                      : "border-neutral-200"
                  }`}
                >

                  <div className="flex items-start justify-between">

                    <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
                      <Car size={20} />
                    </div>

                    <span className="text-xs bg-neutral-100 rounded-full px-3 py-1">
                      {zone.totalSlots} slots
                    </span>

                  </div>

                  <h2 className="text-lg font-semibold mt-6">
                    {zone.name}
                  </h2>

                  <p className="text-sm text-neutral-500 flex items-center gap-1 mt-2">
                    <MapPin size={14} />
                    {zone.location}
                  </p>

                  {zone.latitude && zone.longitude && (
                    <p className="text-xs text-neutral-400 mt-2">
                      {Number(zone.latitude).toFixed(4)},{" "}
                      {Number(zone.longitude).toFixed(4)}
                    </p>
                  )}

                  {zoneSlots.length > 0 && (
                    <div className="mt-4 text-sm">

                      <span className="text-neutral-500">
                        Available:
                      </span>{" "}

                      <span className="font-semibold">
                        {availableSlots}
                      </span>

                      <span className="text-neutral-400">
                        {" "}
                        / {zone.totalSlots}
                      </span>

                    </div>
                  )}

                  <button
                    onClick={() => {
                      setSelectedZone(zone);
                      viewSlots(zone.id);
                    }}
                    className="w-full border border-neutral-200 rounded-xl py-3 mt-6 text-sm font-medium hover:bg-neutral-50"
                  >
                    View slots
                  </button>

                  {slots[zone.id] && (
                    <div className="grid grid-cols-5 gap-2 mt-4">

                      {slots[zone.id].map((slot) => (

                        <div
                          key={slot.id}
                          className={`text-center py-2 rounded-lg text-xs font-medium ${
                            slot.status === "AVAILABLE"
                              ? "bg-neutral-100"
                              : "bg-black text-white"
                          }`}
                        >
                          {slot.slotNumber}
                        </div>

                      ))}

                    </div>
                  )}

                </div>
              );
            })}

          </div>

        </div>

      </div>

      {/* ADD PARKING ZONE MODAL */}
      {showAdd && (

        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-5">

          <div className="bg-white rounded-3xl p-7 w-full max-w-md max-h-[90vh] overflow-y-auto">

            <h2 className="text-xl font-semibold">
              Add parking zone
            </h2>

            <p className="text-sm text-neutral-500 mt-1">
              Add the location and map coordinates.
            </p>

            <form
              onSubmit={createZone}
              className="space-y-4 mt-6"
            >

              <input
                placeholder="Zone name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 outline-none"
              />

              <input
                placeholder="Location"
                value={form.location}
                onChange={(e) =>
                  setForm({
                    ...form,
                    location: e.target.value,
                  })
                }
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 outline-none"
              />

              <input
                type="number"
                min="1"
                placeholder="Total slots"
                value={form.totalSlots}
                onChange={(e) =>
                  setForm({
                    ...form,
                    totalSlots: e.target.value,
                  })
                }
                className="w-full border border-neutral-200 rounded-xl px-4 py-3 outline-none"
              />

              <div className="grid grid-cols-2 gap-3">

                <input
                  type="number"
                  step="any"
                  placeholder="Latitude"
                  value={form.latitude}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      latitude: e.target.value,
                    })
                  }
                  className="w-full border border-neutral-200 rounded-xl px-4 py-3 outline-none"
                />

                <input
                  type="number"
                  step="any"
                  placeholder="Longitude"
                  value={form.longitude}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      longitude: e.target.value,
                    })
                  }
                  className="w-full border border-neutral-200 rounded-xl px-4 py-3 outline-none"
                />

              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="border border-neutral-200 rounded-xl py-3"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-black text-white rounded-xl py-3"
                >
                  Create
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </main>
  );
}

export default AdminParking;