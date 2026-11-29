import { useEffect, useMemo, useState } from "react";
import {
  TrendingUp,
  IndianRupee,
  CalendarDays,
  BarChart3,
  Loader2,
} from "lucide-react";
import api from "../services/api";

function AdminAnalytics() {
  const [bookings, setBookings] = useState([]);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [bookingResponse, billResponse] =
        await Promise.all([
          api.get("http://localhost:8083/api/bookings"),
          api.get("http://localhost:8084/api/billing"),
        ]);

      setBookings(bookingResponse.data || []);
      setBills(billResponse.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const revenue = useMemo(
    () =>
      bills.reduce(
        (sum, bill) =>
          sum + Number(bill.totalAmount || 0),
        0
      ),
    [bills]
  );

  const confirmed = bookings.filter(
    (booking) => booking.status === "CONFIRMED"
  ).length;

  const cancelled = bookings.filter(
    (booking) => booking.status === "CANCELLED"
  ).length;

  const averageRevenue =
    bills.length > 0
      ? Math.round(revenue / bills.length)
      : 0;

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
          Analytics
        </h1>

        <p className="text-neutral-500 mt-2">
          Understand booking activity and revenue trends.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">

          <div className="bg-black text-white rounded-2xl p-6">
            <IndianRupee size={20} />
            <p className="text-sm text-neutral-400 mt-5">
              Revenue
            </p>
            <p className="text-3xl font-semibold mt-1">
              ₹{revenue}
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <CalendarDays size={20} />
            <p className="text-sm text-neutral-500 mt-5">
              Total bookings
            </p>
            <p className="text-3xl font-semibold mt-1">
              {bookings.length}
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <TrendingUp size={20} />
            <p className="text-sm text-neutral-500 mt-5">
              Confirmed
            </p>
            <p className="text-3xl font-semibold mt-1">
              {confirmed}
            </p>
          </div>

          <div className="bg-white border border-neutral-200 rounded-2xl p-6">
            <BarChart3 size={20} />
            <p className="text-sm text-neutral-500 mt-5">
              Average bill
            </p>
            <p className="text-3xl font-semibold mt-1">
              ₹{averageRevenue}
            </p>
          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-5 mt-8">

          <div className="bg-white border border-neutral-200 rounded-2xl p-7">

            <h2 className="text-xl font-semibold">
              Booking status
            </h2>

            <div className="mt-8 space-y-5">

              <div>
                <div className="flex justify-between text-sm">
                  <span>Confirmed</span>
                  <span>{confirmed}</span>
                </div>

                <div className="h-3 bg-neutral-100 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-black rounded-full"
                    style={{
                      width: `${
                        bookings.length
                          ? (confirmed /
                              bookings.length) *
                            100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <span>Cancelled</span>
                  <span>{cancelled}</span>
                </div>

                <div className="h-3 bg-neutral-100 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-neutral-400 rounded-full"
                    style={{
                      width: `${
                        bookings.length
                          ? (cancelled /
                              bookings.length) *
                            100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

            </div>

          </div>

          <div className="bg-black text-white rounded-2xl p-7">

            <TrendingUp size={23} />

            <h2 className="text-xl font-semibold mt-6">
              Revenue overview
            </h2>

            <p className="text-neutral-400 text-sm mt-2">
              Total revenue generated through ParkGrid Billing Service.
            </p>

            <p className="text-5xl font-semibold mt-10">
              ₹{revenue}
            </p>

            <p className="text-sm text-neutral-400 mt-2">
              {bills.length} generated bill
              {bills.length !== 1 ? "s" : ""}
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}

export default AdminAnalytics;