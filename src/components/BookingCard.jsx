import {
  CalendarDays,
  Clock3,
  MapPin,
  Car,
} from "lucide-react";

function BookingCard({ booking, zone, bill, onViewBill }) {
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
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

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours));
    date.setMinutes(Number(minutes));

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-2xl p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center">
            <Car size={20} />
          </div>

          <div>
            <h3 className="font-semibold">
              {zone?.name || "Parking Zone"}
            </h3>

            <p className="text-sm text-neutral-500 flex items-center gap-1 mt-1">
              <MapPin size={14} />
              {zone?.location || "Location unavailable"}
            </p>
          </div>
        </div>

        <span
          className={`text-xs px-3 py-1.5 rounded-full ${
            booking.status === "CONFIRMED"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          {booking.status}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5 pt-5 border-t border-neutral-100">
        <div>
          <p className="text-xs text-neutral-400">Date</p>
          <p className="text-sm font-medium mt-1 flex items-center gap-1">
            <CalendarDays size={14} />
            {formatDate(booking.bookingDate)}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-400">Arrival</p>
          <p className="text-sm font-medium mt-1 flex items-center gap-1">
            <Clock3 size={14} />
            {formatTime(booking.arrivalTime)}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-400">Slot</p>
          <p className="text-sm font-medium mt-1">
            S{booking.slotId}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-400">Amount</p>
          <p className="text-sm font-semibold mt-1">
            {bill ? `₹${bill.totalAmount}` : "—"}
          </p>
        </div>
      </div>

      {bill && (
        <button
          onClick={() => onViewBill?.(bill)}
          className="mt-5 text-sm font-medium underline underline-offset-4 hover:no-underline"
        >
          View billing details
        </button>
      )}
    </div>
  );
}

export default BookingCard;