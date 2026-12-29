import { useEffect, useState } from "react";
import { findRestaurant } from "./restaurants";

const SIMULATED_LATENCY = 450;

// null while loading, undefined when no restaurant has this id.
const useRestaurant = (id) => {
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    setRestaurant(null);
    const timer = setTimeout(
      () => setRestaurant(findRestaurant(id)),
      SIMULATED_LATENCY,
    );
    return () => clearTimeout(timer);
  }, [id]);

  return restaurant;
};

export default useRestaurant;
