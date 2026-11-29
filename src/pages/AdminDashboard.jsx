import { useEffect, useMemo, useState } from "react";
import {
  MapPin,
  Car,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [zones, setZones] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [zonesResponse, bookingsResponse, billsResponse] =
        await Promise.all([
          api.get("http://localhost:8082/api/parking/zones"),
          api.get("http://localhost:8083/api/bookings"),
          api.get("http://localhost:8084/api/billing"),
        ]);

      setZones(zonesResponse.data || []);
      setBookings(bookingsResponse.data || []);
      setBills(billsResponse.data || []);
    } catch (error) {
      console.error("Admin dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalSlots = useMemo(
    () =>
      zones.reduce(
        (sum, zone) => sum + Number(zone.totalSlots || 0),
        0
      ),
    [zones]
  );

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "CONFIRMED"
  ).length;

  const revenue = bills.reduce(
    (sum, bill) => sum + Number(bill.totalAmount || 0),
    0
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f5f0] flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={30} className="animate-spin mx-auto" />
          <p className="text-sm text-neutral-500 mt-3">
            Loading admin dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-6 lg:px-10 py-10">

      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            ADMINISTRATION
          </p>

          <h1 className="text-4xl font-semibold tracking-tight mt-2">
            ParkGrid overview.
          </h1>

          <p className="text-neutral-500 mt-2">
            Monitor parking operations, bookings and revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <MapPin size={20} />
            <p className="text-sm text-neutral-500 mt-5">
              Parking zones
            </p>
            <p className="text-3xl font-semibold mt-1">
              {zones.length}
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <Car size={20} />
            <p className="text-sm text-neutral-500 mt-5">
              Total slots
            </p>
            <p className="text-3xl font-semibold mt-1">
              {totalSlots}
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <CalendarDays size={20} />
            <p className="text-sm text-neutral-500 mt-5">
              Confirmed bookings
            </p>
            <p className="text-3xl font-semibold mt-1">
              {confirmedBookings}
            </p>
          </div>

          <div className="bg-black text-white rounded-2xl p-6">
            <IndianRupee size={20} />
            <p className="text-sm text-neutral-400 mt-5">
              Total revenue
            </p>
            <p className="text-3xl font-semibold mt-1">
              ₹{revenue}
            </p>
          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-5 mt-8">

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">

            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">
                  Parking zones
                </h2>
                <p className="text-sm text-neutral-500 mt-1">
                  Current facilities
                </p>
              </div>

              <button
                onClick={() => navigate("/admin/parking")}
                className="text-sm flex items-center gap-1"
              >
                Manage
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="space-y-3 mt-6">

              {zones.map((zone) => (
                <div
                  key={zone.id}
                  className="border border-neutral-100 rounded-xl p-4 flex justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {zone.name}
                    </p>

                    <p className="text-xs text-neutral-500 mt-1">
                      {zone.location}
                    </p>
                  </div>

                  <span className="text-sm">
                    {zone.totalSlots} slots
                  </span>
                </div>
              ))}

            </div>

          </div>

          <div className="bg-black text-white rounded-2xl p-6">

            <div className="flex items-center gap-3">
              <TrendingUp size={21} />

              <div>
                <h2 className="text-xl font-semibold">
                  Operations
                </h2>

                <p className="text-sm text-neutral-400 mt-1">
                  Quick access
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-7">

              <button
                onClick={() => navigate("/admin/parking")}
                className="bg-white text-black rounded-xl p-4 text-left"
              >
                <Car size={18} />
                <p className="font-medium mt-5">
                  Parking
                </p>
              </button>

              <button
                onClick={() => navigate("/admin/bookings")}
                className="bg-white text-black rounded-xl p-4 text-left"
              >
                <CalendarDays size={18} />
                <p className="font-medium mt-5">
                  Bookings
                </p>
              </button>

              <button
                onClick={() => navigate("/admin/analytics")}
                className="bg-white text-black rounded-xl p-4 text-left col-span-2"
              >
                <TrendingUp size={18} />
                <p className="font-medium mt-5">
                  Analytics
                </p>
              </button>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}

export default AdminDashboard;