import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import ItemList from "./ItemList";

// Controlled accordion: the menu page decides which categories are open.
const RestaurantCategory = ({ data, showItems, setShowIndex, id }) => {
  const panelId = useId();

  return (
    <section id={id} className="panel scroll-mt-28 lg:scroll-mt-20 overflow-hidden">
      <h3>
        <button
          type="button"
          aria-expanded={showItems}
          aria-controls={panelId}
          onClick={setShowIndex}
          className="flex w-full items-center justify-between px-5 py-5 text-left transition-colors hover:bg-cream-100 focus-visible:ring-inset sm:px-7"
        >
          <span className="text-xl font-bold">
            {data.category}
            <span className="ml-2 font-sans text-base font-normal text-ink-500">
              {data.items.length}
            </span>
          </span>
          <ChevronDown
            className={`h-5 w-5 transition-transform duration-300 ${showItems ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </h3>

      <div id={panelId}>
        <AnimatePresence initial={false}>
          {showItems && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="border-t border-ink/10 px-5 sm:px-7">
                <ItemList items={data.items} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RestaurantCategory;
