import {
  MapPin,
  Car,
  ArrowRight,
} from "lucide-react";

function ParkingCard({ zone, onReserve }) {
  return (
    <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden hover:shadow-lg transition">
      <div className="h-36 bg-neutral-900 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <Car size={48} className="text-white/80" />
        </div>

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium">
          ₹40 / hour
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold">
          {zone.name}
        </h3>

        <p className="text-sm text-neutral-500 flex items-center gap-1 mt-2">
          <MapPin size={15} />
          {zone.location}
        </p>

        <div className="flex items-center justify-between mt-5">
          <div>
            <p className="text-xs text-neutral-400">
              Parking capacity
            </p>

            <p className="font-semibold mt-1">
              {zone.totalSlots} slots
            </p>
          </div>

          <button
            onClick={() => onReserve(zone)}
            className="bg-black text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-neutral-800 transition"
          >
            Reserve
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ParkingCard;