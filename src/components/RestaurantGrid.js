import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";

const PromotedRestaurantCard = withPromotedLabel(RestaurantCard);

const RestaurantGrid = ({ restaurants, className = "" }) => (
  <ul
    className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${className}`}
  >
    {restaurants.map((restaurant, index) => {
      const Card = restaurant.promoted ? PromotedRestaurantCard : RestaurantCard;
      return (
        <motion.li
          key={restaurant.id}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -40px" }}
          transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
        >
          <Link
            to={`/restaurants/${restaurant.id}`}
            className="block h-full rounded-3xl"
          >
            <Card {...restaurant} />
          </Link>
        </motion.li>
      );
    })}
  </ul>
);

export default RestaurantGrid;
