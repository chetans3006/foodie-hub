import { createContext } from "react";

export const DEFAULT_LOCATION = "Rahon, Punjab";

const UserContext = createContext({
  loggedInUser: "Default User",
  user: null,
  deliveryLocation: DEFAULT_LOCATION,
  orders: [],
});

export default UserContext;
