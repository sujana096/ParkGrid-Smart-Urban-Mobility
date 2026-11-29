import { useEffect, useMemo, useState } from "react";
import {
  Receipt,
  ArrowLeft,
  IndianRupee,
  CalendarDays,
  Clock3,
  Loader2,
  FileText,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function BillingHistory() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      navigate("/");
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    loadBills(parsedUser.userId);
  }, [navigate]);

  const loadBills = async (userId) => {
    try {
      const response = await api.get(
        `http://localhost:8084/api/billing/user/${userId}`
      );

      setBills(response.data || []);
    } catch (error) {
      console.error("Failed to load bills:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalSpent = useMemo(() => {
    return bills.reduce(
      (sum, bill) => sum + Number(bill.totalAmount || 0),
      0
    );
  }, [bills]);

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-6 lg:px-10 py-10">

      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-sm text-neutral-500 hover:text-black mb-8"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </button>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              PARKGRID
            </p>

            <h1 className="text-4xl font-semibold tracking-tight mt-2">
              Billing history
            </h1>

            <p className="text-neutral-500 mt-2">
              View your parking charges and generated bills.
            </p>
          </div>

          <div className="bg-black text-white rounded-2xl px-6 py-4">

            <p className="text-xs text-neutral-400">
              Total spent
            </p>

            <p className="text-2xl font-semibold mt-1">
              ₹{totalSpent}
            </p>

          </div>

        </div>

        {loading ? (

          <div className="bg-white border border-neutral-200 rounded-3xl p-16 text-center">

            <Loader2
              size={28}
              className="animate-spin mx-auto"
            />

            <p className="text-sm text-neutral-500 mt-4">
              Loading billing history...
            </p>

          </div>

        ) : bills.length === 0 ? (

          <div className="bg-white border border-neutral-200 rounded-3xl p-16 text-center">

            <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mx-auto">
              <Receipt size={28} />
            </div>

            <h2 className="text-xl font-semibold mt-5">
              No bills yet
            </h2>

            <p className="text-sm text-neutral-500 mt-2">
              Your parking bills will appear here after a reservation.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {bills.map((bill) => (

              <div
                key={bill.id}
                className="bg-white border border-neutral-200 rounded-2xl p-6"
              >

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center">
                      <Receipt size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Parking Bill
                      </h3>

                      <p className="text-sm text-neutral-500 mt-1">
                        Booking #
                        {String(bill.bookingId).padStart(5, "0")}
                      </p>
                    </div>

                  </div>

                  <div className="text-left md:text-right">

                    <p className="text-2xl font-semibold">
                      ₹{bill.totalAmount}
                    </p>

                    <span className="inline-block mt-1 px-3 py-1 rounded-full bg-neutral-100 text-xs">
                      {bill.status}
                    </span>

                  </div>

                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6 pt-5 border-t border-neutral-100">

                  <div>
                    <p className="text-xs text-neutral-400">
                      Duration
                    </p>

                    <p className="text-sm font-medium mt-2 flex items-center gap-2">
                      <Clock3 size={15} />
                      {bill.durationHours} hour
                      {Number(bill.durationHours) > 1 ? "s" : ""}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-neutral-400">
                      Hourly rate
                    </p>

                    <p className="text-sm font-medium mt-2 flex items-center gap-1">
                      <IndianRupee size={14} />
                      {bill.hourlyRate}/hour
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-neutral-400">
                      User
                    </p>

                    <p className="text-sm font-medium mt-2">
                      User #{bill.userId}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-neutral-400">
                      Bill status
                    </p>

                    <p className="text-sm font-medium mt-2">
                      {bill.status}
                    </p>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </main>
  );
}

export default BillingHistory;