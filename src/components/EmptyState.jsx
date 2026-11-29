import { Car } from "lucide-react";

function EmptyState({
  title = "Nothing here yet",
  description = "There is nothing to display right now.",
  buttonText,
  onButtonClick,
}) {
  return (
    <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center">
      <div className="w-14 h-14 rounded-2xl bg-neutral-100 flex items-center justify-center mx-auto">
        <Car size={25} className="text-neutral-500" />
      </div>

      <h3 className="font-semibold text-lg mt-4">
        {title}
      </h3>

      <p className="text-sm text-neutral-500 mt-2 max-w-md mx-auto">
        {description}
      </p>

      {buttonText && (
        <button
          onClick={onButtonClick}
          className="mt-5 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}

export default EmptyState;