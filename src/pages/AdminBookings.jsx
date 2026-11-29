import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Car,
  Loader2,
} from "lucide-react";
import api from "../services/api";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [bookingResponse, zoneResponse] =
        await Promise.all([
          api.get("http://localhost:8083/api/bookings"),
          api.get("http://localhost:8082/api/parking/zones"),
        ]);

      setBookings(bookingResponse.data || []);
      setZones(zoneResponse.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getZone = (zoneId) =>
    zones.find((zone) => zone.id === zoneId);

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

        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          ADMINISTRATION
        </p>

        <h1 className="text-4xl font-semibold mt-2">
          Booking management
        </h1>

        <p className="text-neutral-500 mt-2">
          Monitor all parking reservations.
        </p>

        <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden mt-10">

          {bookings.length === 0 ? (

            <div className="p-16 text-center">
              <CalendarDays
                size={30}
                className="mx-auto"
              />

              <h2 className="font-semibold mt-4">
                No bookings yet
              </h2>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-sm">

                <thead className="bg-neutral-50 border-b border-neutral-200">

                  <tr>
                    <th className="text-left px-6 py-4">
                      Booking
                    </th>

                    <th className="text-left px-6 py-4">
                      User
                    </th>

                    <th className="text-left px-6 py-4">
                      Parking
                    </th>

                    <th className="text-left px-6 py-4">
                      Date & time
                    </th>

                    <th className="text-left px-6 py-4">
                      Duration
                    </th>

                    <th className="text-left px-6 py-4">
                      Status
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {bookings.map((booking) => {

                    const zone = getZone(
                      booking.zoneId
                    );

                    return (
                      <tr
                        key={booking.id}
                        className="border-b border-neutral-100"
                      >

                        <td className="px-6 py-5 font-medium">
                          PG-
                          {String(booking.id).padStart(
                            5,
                            "0"
                          )}
                        </td>

                        <td className="px-6 py-5">
                          User #{booking.userId}
                        </td>

                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                            <Car size={15} />

                            <div>
                              <p className="font-medium">
                                {zone?.name ||
                                  "Parking Zone"}
                              </p>

                              <p className="text-xs text-neutral-400">
                                Slot #{booking.slotId}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <p>
                            {booking.bookingDate}
                          </p>

                          <p className="text-xs text-neutral-400 mt-1">
                            <Clock3
                              size={12}
                              className="inline mr-1"
                            />
                            {booking.arrivalTime}
                          </p>
                        </td>

                        <td className="px-6 py-5">
                          {booking.durationHours} hr
                        </td>

                        <td className="px-6 py-5">

                          <span
                            className={`px-3 py-1 rounded-full text-xs ${
                              booking.status ===
                              "CONFIRMED"
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            {booking.status}
                          </span>

                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </main>
  );
}

export default AdminBookings;