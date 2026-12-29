import { useCallback, useContext, useState } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import UserContext from "../utils/UserContext";
import { useToast } from "../utils/ToastContext";
import useDismiss from "../utils/useDismiss";
import Popover from "./Popover";

const SAVED_AREAS = [
  "Rahon, Punjab",
  "Nawanshahr, Punjab",
  "Ludhiana, Punjab",
  "Chandigarh",
  "Jalandhar, Punjab",
];

const LocationSelector = () => {
  const { deliveryLocation, setDeliveryLocation } = useContext(UserContext);
  const [isOpen, setIsOpen] = useState(false);
  const [customArea, setCustomArea] = useState("");
  const showToast = useToast();
  const close = useCallback(() => setIsOpen(false), []);
  const ref = useDismiss(isOpen, close);

  const choose = (area) => {
    setDeliveryLocation(area);
    setCustomArea("");
    close();
    showToast(`Delivering to ${area}`);
  };

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex max-w-full items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition-colors hover:bg-cream-200"
      >
        <MapPin className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        <span className="sr-only">Deliver to</span>
        <span className="truncate">{deliveryLocation}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <Popover isOpen={isOpen} className="left-0 top-full mt-2 w-72 p-3">
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (customArea.trim()) choose(customArea.trim());
          }}
        >
          <input
            className="field !px-3 !py-2"
            aria-label="Enter your area or city"
            placeholder="Enter area or city"
            value={customArea}
            onChange={(event) => setCustomArea(event.target.value)}
          />
          <button type="submit" className="btn-dark !px-4 !py-2">
            Set
          </button>
        </form>
        <ul className="mt-2">
          {SAVED_AREAS.map((area) => (
            <li key={area}>
              <button
                type="button"
                onClick={() => choose(area)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-cream-100"
              >
                {area}
                {area === deliveryLocation && (
                  <Check className="h-4 w-4 text-brand-600" aria-label="Selected" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </Popover>
    </div>
  );
};

export default LocationSelector;
