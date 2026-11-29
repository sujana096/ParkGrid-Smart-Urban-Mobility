import { useEffect, useState } from "react";

import {
  MapPin,
  Search,
  CalendarDays,
  Clock3,
  ArrowRight,
  X,
  Car,
  CheckCircle,
  Navigation,
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import api from "../services/api";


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


function MapCenter({ zone }) {

  const map = useMap();

  useEffect(() => {

    if (
      zone &&
      zone.latitude &&
      zone.longitude
    ) {
      map.flyTo(
        [zone.latitude, zone.longitude],
        14,
        {
          duration: 0.8,
        }
      );
    }

  }, [zone, map]);

  return null;
}


function UserDashboard() {

  const [parkingZones, setParkingZones] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchLocation, setSearchLocation] =
    useState("");

  const [selectedZone, setSelectedZone] =
    useState(null);

  const [zoneSlots, setZoneSlots] =
    useState([]);

  const [loadingSlots, setLoadingSlots] =
    useState(false);

  const [selectedSlot, setSelectedSlot] =
    useState(null);

  const [bookingDate, setBookingDate] =
    useState("");

  const [arrivalTime, setArrivalTime] =
    useState("");

  const [durationHours, setDurationHours] =
    useState(1);

  const [bookingLoading, setBookingLoading] =
    useState(false);

  const [bookingSuccess, setBookingSuccess] =
    useState(false);

  const [billingDetails, setBillingDetails] =
    useState(null);

  const [billingLoading, setBillingLoading] =
    useState(false);


  useEffect(() => {

    fetchParkingZones();

  }, []);


  const fetchParkingZones = async () => {

    try {

      const response = await api.get(
        "http://localhost:8082/api/parking/zones"
      );

      setParkingZones(response.data);

    } catch (error) {

      console.error(
        "Failed to load parking zones:",
        error
      );

    } finally {

      setLoading(false);

    }
  };


  const filteredZones =
    parkingZones.filter((zone) =>

      zone.name
        .toLowerCase()
        .includes(
          searchLocation.toLowerCase()
        )

      ||

      zone.location
        .toLowerCase()
        .includes(
          searchLocation.toLowerCase()
        )
    );


  const totalSlots =
    parkingZones.reduce(
      (total, zone) =>
        total + zone.totalSlots,
      0
    );


  const openBooking = async (zone) => {

    setSelectedZone(zone);

    setSelectedSlot(null);

    setBookingSuccess(false);

    setBillingDetails(null);

    setLoadingSlots(true);

    try {

      const response = await api.get(
        `http://localhost:8082/api/parking/zones/${zone.id}/slots`
      );

      setZoneSlots(response.data);

    } catch (error) {

      console.error(
        "Failed to load parking slots:",
        error
      );

      alert(
        "Unable to load parking slots."
      );

    } finally {

      setLoadingSlots(false);

    }
  };


  const closeBooking = () => {

    setSelectedZone(null);

    setZoneSlots([]);

    setSelectedSlot(null);

    setBookingDate("");

    setArrivalTime("");

    setDurationHours(1);

    setBookingSuccess(false);

    setBillingDetails(null);

    setBillingLoading(false);
  };


  const handleBooking = async () => {

    if (!selectedSlot) {

      alert(
        "Please select a parking slot."
      );

      return;
    }

    if (!bookingDate) {

      alert(
        "Please select a booking date."
      );

      return;
    }

    if (!arrivalTime) {

      alert(
        "Please select an arrival time."
      );

      return;
    }

    const storedUser =
      localStorage.getItem("user");

    if (!storedUser) {

      alert(
        "Please login again."
      );

      return;
    }

    const user =
      JSON.parse(storedUser);

    setBookingLoading(true);

    try {

      const bookingResponse =
        await api.post(
          "http://localhost:8083/api/bookings",
          {
            userId: user.userId,

            zoneId: selectedZone.id,

            slotId: selectedSlot.id,

            bookingDate: bookingDate,

            arrivalTime: arrivalTime,

            durationHours:
              Number(durationHours),
          }
        );


      const bookingId =
        bookingResponse.data?.id ??
        bookingResponse.data?.bookingId;


      setBookingSuccess(true);


      if (bookingId) {

        setBillingLoading(true);

        try {

          const billingResponse =
            await api.get(
              `http://localhost:8084/api/billing/booking/${bookingId}`
            );

          setBillingDetails(
            billingResponse.data
          );

        } catch (billingError) {

          console.error(
            "Billing error:",
            billingError
          );

          setBillingDetails(null);

        } finally {

          setBillingLoading(false);
        }
      }


      fetchParkingZones();


      const slotsResponse =
        await api.get(
          `http://localhost:8082/api/parking/zones/${selectedZone.id}/slots`
        );

      setZoneSlots(
        slotsResponse.data
      );

    } catch (error) {

      console.error(
        "Booking error:",
        error
      );

      alert(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to complete booking."
      );

    } finally {

      setBookingLoading(false);

    }
  };


  return (

    <main className="max-w-7xl mx-auto px-6 lg:px-10 py-10">

      {/* HEADER */}

      <div className="mb-10">

        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500 mb-2">
          PARKING
        </p>

        <h1 className="text-4xl font-semibold tracking-tight">
          Find a parking spot.
        </h1>

        <p className="text-neutral-500 mt-2">
          Check availability and reserve your spot before you arrive.
        </p>

      </div>


      {/* SEARCH */}

      <div className="bg-black rounded-2xl p-6 lg:p-8 text-white mb-10">

        <div className="grid md:grid-cols-3 gap-4">

          <div>

            <label className="text-sm text-neutral-400 block mb-2">
              Location
            </label>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 flex items-center gap-3">

              <MapPin
                size={18}
                className="text-neutral-400"
              />

              <input
                type="text"
                placeholder="Where do you want to park?"
                value={searchLocation}
                onChange={(e) =>
                  setSearchLocation(
                    e.target.value
                  )
                }
                className="bg-transparent outline-none w-full text-sm placeholder:text-neutral-500"
              />

            </div>

          </div>


          <div>

            <label className="text-sm text-neutral-400 block mb-2">
              Date
            </label>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 flex items-center gap-3">

              <CalendarDays
                size={18}
                className="text-neutral-400"
              />

              <input
                type="date"
                className="bg-transparent outline-none w-full text-sm"
              />

            </div>

          </div>


          <div>

            <label className="text-sm text-neutral-400 block mb-2">
              Arrival time
            </label>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 flex items-center gap-3">

              <Clock3
                size={18}
                className="text-neutral-400"
              />

              <input
                type="time"
                className="bg-transparent outline-none w-full text-sm"
              />

            </div>

          </div>

        </div>


        <button
          type="button"
          onClick={fetchParkingZones}
          className="mt-5 bg-white text-black px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:bg-neutral-200 transition"
        >

          Find parking

          <Search size={18} />

        </button>

      </div>


      {/* MAP */}

      <div className="mb-10">

        <div className="flex items-center justify-between mb-4">

          <div>

            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              MAP
            </p>

            <h2 className="text-2xl font-semibold mt-1">
              Parking locations
            </h2>

          </div>

          <div className="text-sm text-neutral-500">
            {filteredZones.length} locations
          </div>

        </div>


        <div className="rounded-2xl overflow-hidden border border-neutral-200 h-[420px]">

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


            <MapCenter
              zone={
                selectedZone
              }
            />


            {filteredZones.map(
              (zone) => (

                zone.latitude &&
                zone.longitude && (

                  <Marker
                    key={zone.id}
                    position={[
                      zone.latitude,
                      zone.longitude,
                    ]}
                    eventHandlers={{
                      click: () =>
                        setSelectedZone(zone),
                    }}
                  >

                    <Popup>

                      <div className="min-w-[190px]">

                        <p className="font-semibold text-black">
                          {zone.name}
                        </p>

                        <p className="text-sm text-neutral-500 mt-1">
                          {zone.location}
                        </p>

                        <p className="text-sm mt-2">
                          {zone.totalSlots} slots
                        </p>

                        <button
                          onClick={() =>
                            openBooking(zone)
                          }
                          className="mt-3 bg-black text-white px-3 py-2 rounded-lg text-sm w-full"
                        >
                          Reserve
                        </button>

                      </div>

                    </Popup>

                  </Marker>

                )

              )
            )}

          </MapContainer>

        </div>

      </div>


      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-4 mb-10">

        <div className="bg-white border border-neutral-200 rounded-2xl p-6">

          <div className="flex items-center gap-3">

            <div className="bg-black text-white rounded-xl p-3">
              <Car size={20} />
            </div>

            <div>

              <p className="text-sm text-neutral-500">
                Parking locations
              </p>

              <p className="text-2xl font-semibold">
                {parkingZones.length}
              </p>

            </div>

          </div>

        </div>


        <div className="bg-white border border-neutral-200 rounded-2xl p-6">

          <div className="flex items-center gap-3">

            <div className="bg-black text-white rounded-xl p-3">
              <Navigation size={20} />
            </div>

            <div>

              <p className="text-sm text-neutral-500">
                Total parking slots
              </p>

              <p className="text-2xl font-semibold">
                {totalSlots}
              </p>

            </div>

          </div>

        </div>


        <div className="bg-white border border-neutral-200 rounded-2xl p-6">

          <div>

            <p className="text-sm text-neutral-500">
              Standard rate
            </p>

            <p className="text-2xl font-semibold">
              ₹40
              <span className="text-sm font-normal text-neutral-500">
                /hour
              </span>
            </p>

          </div>

        </div>

      </div>


      {/* PARKING LIST */}

      <div>

        <div className="flex items-end justify-between mb-6">

          <div>

            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              AVAILABLE LOCATIONS
            </p>

            <h2 className="text-2xl font-semibold mt-1">
              Choose where to park
            </h2>

          </div>

        </div>


        {loading ? (

          <div className="text-neutral-500">
            Loading parking locations...
          </div>

        ) : filteredZones.length === 0 ? (

          <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-10 text-center">

            <p className="font-medium">
              No parking locations found.
            </p>

            <p className="text-sm text-neutral-500 mt-1">
              Try another location.
            </p>

          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            {filteredZones.map(
              (zone) => (

                <div
                  key={zone.id}
                  className="bg-white border border-neutral-200 rounded-2xl p-6 hover:border-black transition"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <div className="flex items-center gap-2">

                        <MapPin size={18} />

                        <h3 className="font-semibold">
                          {zone.name}
                        </h3>

                      </div>

                      <p className="text-sm text-neutral-500 mt-2">
                        {zone.location}
                      </p>

                    </div>

                    <span className="text-xs bg-neutral-100 px-3 py-1 rounded-full">
                      ₹40/hr
                    </span>

                  </div>


                  <div className="border-t border-neutral-100 my-5" />


                  <div className="flex justify-between items-center">

                    <div>

                      <p className="text-sm text-neutral-500">
                        Capacity
                      </p>

                      <p className="font-semibold">
                        {zone.totalSlots} slots
                      </p>

                    </div>


                    <button
                      type="button"
                      onClick={() =>
                        openBooking(zone)
                      }
                      className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-neutral-800 transition flex items-center gap-2"
                    >

                      Reserve

                      <ArrowRight size={16} />

                    </button>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>


      {/* BOOKING MODAL */}

      {selectedZone && (

        <div className="fixed inset-0 bg-black/60 flex items-center justify-center px-6 z-[1000]">

          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative z-[1001]">

            <div className="flex items-center justify-between p-6 border-b border-neutral-200">

              <div>

                <p className="text-sm text-neutral-500">
                  RESERVE PARKING
                </p>

                <h2 className="text-2xl font-semibold mt-1">
                  {selectedZone.name}
                </h2>

                <p className="text-sm text-neutral-500 mt-1">
                  {selectedZone.location}
                </p>

              </div>


              <button
                onClick={closeBooking}
                className="p-2 rounded-lg hover:bg-neutral-100"
              >

                <X size={20} />

              </button>

            </div>


            {bookingSuccess ? (

              <div className="p-8">

                <div className="flex items-center gap-3 mb-6">

                  <div className="bg-black text-white rounded-full p-3">

                    <CheckCircle size={24} />

                  </div>

                  <div>

                    <h3 className="text-xl font-semibold">
                      Booking confirmed
                    </h3>

                    <p className="text-sm text-neutral-500">
                      Your parking slot has been reserved.
                    </p>

                  </div>

                </div>


                <div className="bg-neutral-50 rounded-2xl p-6 space-y-4">

                  <div className="flex justify-between">

                    <span className="text-neutral-500">
                      Parking
                    </span>

                    <span className="font-medium">
                      {selectedZone.name}
                    </span>

                  </div>


                  <div className="flex justify-between">

                    <span className="text-neutral-500">
                      Slot
                    </span>

                    <span className="font-medium">
                      {selectedSlot?.slotNumber}
                    </span>

                  </div>


                  <div className="flex justify-between">

                    <span className="text-neutral-500">
                      Duration
                    </span>

                    <span className="font-medium">
                      {durationHours} hours
                    </span>

                  </div>


                  {billingLoading ? (

                    <p className="text-sm text-neutral-500">
                      Generating bill...
                    </p>

                  ) : billingDetails ? (

                    <>

                      <div className="border-t border-neutral-200 pt-4 flex justify-between">

                        <span className="text-neutral-500">
                          Hourly rate
                        </span>

                        <span>
                          ₹{billingDetails.hourlyRate}
                        </span>

                      </div>

                      <div className="flex justify-between text-lg font-semibold">

                        <span>
                          Total
                        </span>

                        <span>
                          ₹{billingDetails.totalAmount}
                        </span>

                      </div>

                    </>

                  ) : (

                    <div className="border-t border-neutral-200 pt-4 flex justify-between text-lg font-semibold">

                      <span>
                        Total
                      </span>

                      <span>
                        ₹{40 * Number(durationHours)}
                      </span>

                    </div>

                  )}

                </div>


                <p className="text-xs text-neutral-500 mt-5 text-center">
                  Bill generated by ParkGrid Billing Service
                </p>


                <button
                  onClick={closeBooking}
                  className="mt-6 w-full bg-black text-white py-3 rounded-xl font-medium"
                >
                  Done
                </button>

              </div>

            ) : (

              <div className="p-6">

                <h3 className="font-semibold mb-4">
                  Select a parking slot
                </h3>


                {loadingSlots ? (

                  <p className="text-neutral-500">
                    Loading slots...
                  </p>

                ) : (

                  <div className="grid grid-cols-5 sm:grid-cols-6 gap-3">

                    {zoneSlots.map(
                      (slot) => {

                        const available =
                          slot.status ===
                          "AVAILABLE";

                        const selected =
                          selectedSlot?.id ===
                          slot.id;

                        return (

                          <button
                            key={slot.id}
                            disabled={!available}
                            onClick={() =>
                              setSelectedSlot(
                                slot
                              )
                            }
                            className={`
                              rounded-xl
                              border
                              p-3
                              text-sm
                              transition
                              ${
                                selected
                                  ? "bg-black text-white border-black"
                                  : available
                                  ? "bg-white border-neutral-300 hover:border-black"
                                  : "bg-neutral-200 text-neutral-400 border-neutral-200 cursor-not-allowed"
                              }
                            `}
                          >

                            {slot.slotNumber}

                          </button>

                        );
                      }
                    )}

                  </div>

                )}


                <div className="grid md:grid-cols-3 gap-4 mt-8">

                  <div>

                    <label className="text-sm text-neutral-500 block mb-2">
                      Date
                    </label>

                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) =>
                        setBookingDate(
                          e.target.value
                        )
                      }
                      className="w-full border border-neutral-300 rounded-xl px-4 py-3 outline-none focus:border-black"
                    />

                  </div>


                  <div>

                    <label className="text-sm text-neutral-500 block mb-2">
                      Arrival time
                    </label>

                    <input
                      type="time"
                      value={arrivalTime}
                      onChange={(e) =>
                        setArrivalTime(
                          e.target.value
                        )
                      }
                      className="w-full border border-neutral-300 rounded-xl px-4 py-3 outline-none focus:border-black"
                    />

                  </div>


                  <div>

                    <label className="text-sm text-neutral-500 block mb-2">
                      Duration
                    </label>

                    <select
                      value={durationHours}
                      onChange={(e) =>
                        setDurationHours(
                          Number(e.target.value)
                        )
                      }
                      className="w-full border border-neutral-300 rounded-xl px-4 py-3 outline-none focus:border-black"
                    >

                      {[1, 2, 3, 4, 5, 6, 8].map(
                        (hours) => (

                          <option
                            key={hours}
                            value={hours}
                          >
                            {hours} hour
                            {hours > 1
                              ? "s"
                              : ""}
                          </option>

                        )
                      )}

                    </select>

                  </div>

                </div>


                <div className="bg-neutral-50 rounded-xl p-4 mt-6 flex justify-between">

                  <span className="text-neutral-500">
                    Estimated total
                  </span>

                  <span className="font-semibold">
                    ₹{40 * Number(durationHours)}
                  </span>

                </div>


                <button
                  onClick={handleBooking}
                  disabled={bookingLoading}
                  className="mt-6 w-full bg-black text-white py-3 rounded-xl font-medium disabled:opacity-50"
                >

                  {bookingLoading
                    ? "Confirming..."
                    : "Confirm booking"}

                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </main>

  );
}

export default UserDashboard;