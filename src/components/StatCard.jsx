import { ArrowUpRight } from "lucide-react";

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="bg-white border border-neutral-200 rounded-2xl p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center">
          {Icon && <Icon size={19} />}
        </div>

        <ArrowUpRight size={17} className="text-neutral-400" />
      </div>

      <p className="text-sm text-neutral-500 mt-5">{title}</p>

      <h3 className="text-3xl font-semibold mt-1">{value}</h3>

      {subtitle && (
        <p className="text-xs text-neutral-400 mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default StatCard;