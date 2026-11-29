import { useEffect, useMemo, useState } from "react";

import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Car,
  Receipt,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";


function MyBookings() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [zones, setZones] = useState([]);
  const [bills, setBills] = useState({});

  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState(null);

  const [selectedBill, setSelectedBill] = useState(null);
  const [cancelBooking, setCancelBooking] = useState(null);


  useEffect(() => {

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      navigate("/");
      return;
    }

    const parsedUser = JSON.parse(storedUser);

    setUser(parsedUser);

    loadData(parsedUser.userId);

  }, [navigate]);


  const loadData = async (userId) => {

    setLoading(true);

    try {

      const [bookingResponse, zoneResponse] =
        await Promise.all([

          api.get(
            `http://localhost:8083/api/bookings/user/${userId}`
          ),

          api.get(
            "http://localhost:8082/api/parking/zones"
          ),

        ]);


      const bookingData =
        bookingResponse.data || [];

      setBookings(bookingData);

      setZones(
        zoneResponse.data || []
      );

      setBills({});

      await loadBills(bookingData);

    } catch (error) {

      console.error(
        "Failed to load bookings:",
        error
      );

    } finally {

      setLoading(false);

    }
  };


  const loadBills = async (bookingData) => {

    for (const booking of bookingData) {

      try {

        const response = await api.get(
          `http://localhost:8084/api/billing/booking/${booking.id}`
        );

        setBills((previous) => ({
          ...previous,
          [booking.id]: response.data,
        }));

      } catch (error) {

        console.log(
          `No bill found for booking ${booking.id}`
        );

      }
    }
  };


  const getZone = (zoneId) => {

    return zones.find(
      (zone) => zone.id === zoneId
    );

  };


  const formatDate = (date) => {

    if (!date) return "-";

    return new Date(
      `${date}T00:00:00`
    ).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );

  };


  const formatTime = (time) => {

    if (!time) return "-";

    const [hours, minutes] =
      time.split(":");

    const date = new Date();

    date.setHours(Number(hours));
    date.setMinutes(Number(minutes));

    return date.toLocaleTimeString(
      "en-IN",
      {
        hour: "numeric",
        minute: "2-digit",
      }
    );

  };


  const isUpcoming = (booking) => {

    if (booking.status !== "CONFIRMED") {
      return false;
    }

    const bookingDate = new Date(
      `${booking.bookingDate}T${
        booking.arrivalTime || "00:00"
      }`
    );

    return bookingDate >= new Date();

  };


  const upcomingBookings = useMemo(

    () =>
      bookings.filter(
        (booking) =>
          isUpcoming(booking)
      ),

    [bookings]

  );


  const pastBookings = useMemo(

    () =>
      bookings.filter(
        (booking) =>
          !isUpcoming(booking)
      ),

    [bookings]

  );


  // FIXED CANCELLATION
  const handleCancel = async () => {

    if (!cancelBooking) {
      return;
    }

    setCancelLoading(
      cancelBooking.id
    );

    try {

      await api.post(
        `http://localhost:8083/api/bookings/${cancelBooking.id}/cancel`
      );


      // Reload everything so the UI
      // immediately reflects cancellation
      if (user) {

        await loadData(
          user.userId
        );

      }


      setCancelBooking(null);

      alert(
        "Booking cancelled successfully. The parking slot is available again."
      );

    } catch (error) {

      console.error(
        "Cancellation failed:",
        error
      );

      alert(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to cancel booking."
      );

    } finally {

      setCancelLoading(null);

    }
  };


  const BookingCard = ({
    booking,
  }) => {

    const zone =
      getZone(booking.zoneId);

    const bill =
      bills[booking.id];

    const upcoming =
      isUpcoming(booking);


    return (

      <div className="bg-white border border-neutral-200 rounded-3xl p-6 hover:shadow-md transition">

        {/* TOP */}

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center">

              <Car size={21} />

            </div>


            <div>

              <h3 className="text-lg font-semibold">

                {zone?.name ||
                  "Parking Zone"}

              </h3>


              <p className="text-sm text-neutral-500 flex items-center gap-1 mt-1">

                <MapPin size={14} />

                {zone?.location ||
                  "Location unavailable"}

              </p>

            </div>

          </div>


          <span
            className={`px-3 py-1.5 rounded-full text-xs font-medium w-fit ${
              booking.status === "CONFIRMED"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}
          >

            {booking.status}

          </span>

        </div>


        {/* DETAILS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6 pt-5 border-t border-neutral-100">

          <div>

            <p className="text-xs text-neutral-400">
              Date
            </p>

            <p className="text-sm font-medium mt-2 flex items-center gap-2">

              <CalendarDays size={15} />

              {formatDate(
                booking.bookingDate
              )}

            </p>

          </div>


          <div>

            <p className="text-xs text-neutral-400">
              Arrival
            </p>

            <p className="text-sm font-medium mt-2 flex items-center gap-2">

              <Clock3 size={15} />

              {formatTime(
                booking.arrivalTime
              )}

            </p>

          </div>


          <div>

            <p className="text-xs text-neutral-400">
              Duration
            </p>

            <p className="text-sm font-medium mt-2">

              {booking.durationHours} hour
              {Number(
                booking.durationHours
              ) > 1
                ? "s"
                : ""}

            </p>

          </div>


          <div>

            <p className="text-xs text-neutral-400">
              Parking slot
            </p>

            <p className="text-sm font-semibold mt-2">
              Slot #{booking.slotId}
            </p>

          </div>

        </div>


        {/* FOOTER */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-5 border-t border-neutral-100">

          <div>

            <p className="text-xs text-neutral-400">
              Booking ID
            </p>

            <p className="text-sm font-medium mt-1">

              PG-
              {String(
                booking.id
              ).padStart(5, "0")}

            </p>

          </div>


          <div className="flex items-center gap-3">

            {bill && (

              <>

                <div className="text-right mr-2">

                  <p className="text-xs text-neutral-400">
                    Total
                  </p>

                  <p className="font-semibold">
                    ₹{bill.totalAmount}
                  </p>

                </div>


                <button
                  onClick={() =>
                    setSelectedBill(bill)
                  }
                  className="px-4 py-2.5 rounded-xl border border-neutral-200 text-sm font-medium flex items-center gap-2 hover:bg-neutral-50"
                >

                  <Receipt size={16} />

                  View bill

                </button>

              </>

            )}


            {upcoming && (

              <button
                onClick={() =>
                  setCancelBooking(
                    booking
                  )
                }
                className="px-4 py-2.5 rounded-xl bg-black text-white text-sm font-medium hover:bg-neutral-800"
              >

                Cancel

              </button>

            )}

          </div>

        </div>

      </div>

    );

  };


  return (

    <main className="min-h-screen bg-[#f7f5f0]">

      {/* HEADER */}

      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-10 pb-7">

        <button
          onClick={() =>
            navigate("/dashboard")
          }
          className="flex items-center gap-2 text-sm text-neutral-500 hover:text-black mb-8"
        >

          <ArrowLeft size={17} />

          Back to dashboard

        </button>


        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
          PARKGRID
        </p>


        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">

          <div>

            <h1 className="text-4xl font-semibold tracking-tight mt-2">
              My Bookings
            </h1>

            <p className="text-neutral-500 mt-2">
              Manage your parking reservations and bills.
            </p>

          </div>


          <div className="bg-black text-white rounded-2xl px-5 py-4">

            <p className="text-xs text-neutral-400">
              Total bookings
            </p>

            <p className="text-2xl font-semibold mt-1">
              {bookings.length}
            </p>

          </div>

        </div>

      </div>


      {/* CONTENT */}

      <div className="max-w-6xl mx-auto px-6 lg:px-10 pb-16">

        {loading ? (

          <div className="bg-white border border-neutral-200 rounded-3xl p-14 text-center">

            <Loader2
              size={28}
              className="animate-spin mx-auto"
            />

            <p className="text-sm text-neutral-500 mt-4">
              Loading your bookings...
            </p>

          </div>

        ) : bookings.length === 0 ? (

          <div className="bg-white border border-neutral-200 rounded-3xl p-14 text-center">

            <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mx-auto">

              <Car size={28} />

            </div>


            <h2 className="text-xl font-semibold mt-5">
              No bookings yet
            </h2>


            <p className="text-sm text-neutral-500 mt-2">
              Reserve your first parking slot and it will appear here.
            </p>


            <button
              onClick={() =>
                navigate("/dashboard")
              }
              className="mt-6 bg-black text-white px-6 py-3 rounded-xl text-sm font-medium"
            >
              Find parking
            </button>

          </div>

        ) : (

          <div className="space-y-10">

            {/* UPCOMING */}

            <section>

              <div className="mb-5">

                <h2 className="text-xl font-semibold">
                  Upcoming bookings
                </h2>

                <p className="text-sm text-neutral-500 mt-1">
                  Your active parking reservations.
                </p>

              </div>


              {upcomingBookings.length === 0 ? (

                <div className="bg-white border border-neutral-200 rounded-2xl p-7">

                  <p className="text-sm text-neutral-500">
                    You don't have any upcoming bookings.
                  </p>

                </div>

              ) : (

                <div className="space-y-4">

                  {upcomingBookings.map(
                    (booking) => (

                      <BookingCard
                        key={booking.id}
                        booking={booking}
                      />

                    )
                  )}

                </div>

              )}

            </section>


            {/* HISTORY */}

            <section>

              <div className="mb-5">

                <h2 className="text-xl font-semibold">
                  Booking history
                </h2>

                <p className="text-sm text-neutral-500 mt-1">
                  Your previous parking activity.
                </p>

              </div>


              {pastBookings.length === 0 ? (

                <div className="bg-white border border-neutral-200 rounded-2xl p-7">

                  <p className="text-sm text-neutral-500">
                    No previous bookings yet.
                  </p>

                </div>

              ) : (

                <div className="space-y-4">

                  {pastBookings.map(
                    (booking) => (

                      <BookingCard
                        key={booking.id}
                        booking={booking}
                      />

                    )
                  )}

                </div>

              )}

            </section>

          </div>

        )}

      </div>


      {/* CANCEL MODAL */}

      {cancelBooking && (

        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-5">

          <div className="bg-white rounded-3xl w-full max-w-md p-7 shadow-2xl">

            <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center">

              <AlertCircle size={22} />

            </div>


            <h2 className="text-xl font-semibold mt-5">
              Cancel this booking?
            </h2>


            <p className="text-sm text-neutral-500 mt-2">
              Your parking slot will be released and become available again.
            </p>


            <div className="bg-[#f7f5f0] rounded-xl p-4 mt-5 text-sm">

              <p className="font-medium">

                {getZone(
                  cancelBooking.zoneId
                )?.name ||
                  "Parking Zone"}

              </p>


              <p className="text-neutral-500 mt-1">

                Slot #{cancelBooking.slotId}
                {" • "}
                {formatDate(
                  cancelBooking.bookingDate
                )}

              </p>

            </div>


            <div className="grid grid-cols-2 gap-3 mt-6">

              <button
                onClick={() =>
                  setCancelBooking(null)
                }
                className="border border-neutral-200 py-3 rounded-xl text-sm font-medium hover:bg-neutral-50"
              >
                Keep booking
              </button>


              <button
                onClick={handleCancel}
                disabled={
                  cancelLoading !== null
                }
                className="bg-black text-white py-3 rounded-xl text-sm font-medium disabled:opacity-50"
              >

                {cancelLoading !== null
                  ? "Cancelling..."
                  : "Yes, cancel"}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* BILL MODAL */}

      {selectedBill && (

        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-5">

          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">

            <div className="p-6 border-b border-neutral-100 flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center">

                  <Receipt size={19} />

                </div>


                <div>

                  <h3 className="font-semibold">
                    Parking Bill
                  </h3>

                  <p className="text-xs text-neutral-400">
                    ParkGrid Billing Service
                  </p>

                </div>

              </div>


              <button
                onClick={() =>
                  setSelectedBill(null)
                }
                className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center"
              >

                <X size={17} />

              </button>

            </div>


            <div className="p-6">

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">

                  <span className="text-neutral-500">
                    Booking ID
                  </span>

                  <span className="font-medium">

                    PG-
                    {String(
                      selectedBill.bookingId
                    ).padStart(5, "0")}

                  </span>

                </div>


                <div className="flex justify-between">

                  <span className="text-neutral-500">
                    Duration
                  </span>

                  <span>

                    {selectedBill.durationHours} hour
                    {Number(
                      selectedBill.durationHours
                    ) > 1
                      ? "s"
                      : ""}

                  </span>

                </div>


                <div className="flex justify-between">

                  <span className="text-neutral-500">
                    Hourly rate
                  </span>

                  <span>
                    ₹{selectedBill.hourlyRate}
                  </span>

                </div>


                <div className="border-t border-neutral-200 pt-4 flex justify-between">

                  <span className="font-semibold">
                    Total amount
                  </span>

                  <span className="text-2xl font-semibold">
                    ₹{selectedBill.totalAmount}
                  </span>

                </div>

              </div>


              <button
                onClick={() =>
                  setSelectedBill(null)
                }
                className="w-full bg-black text-white py-3.5 rounded-xl mt-7 font-medium"
              >
                Done
              </button>

            </div>

          </div>

        </div>

      )}

    </main>

  );

}

export default MyBookings;