import { useMemo } from "react";
import UserContext, { DEFAULT_LOCATION } from "./UserContext";
import useStoredState from "./useStoredState";

const nameFromEmail = (email) =>
  email
    .split("@")[0]
    .split(/[._\-+\d]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ") || "Foodie";

// There is no auth server, so profiles live on this device only. Passwords are
// never passed in here or stored.
export const UserProvider = ({ children }) => {
  const [user, setUser] = useStoredState("user", null);
  const [profiles, setProfiles] = useStoredState("profiles", {});
  const [deliveryLocation, setDeliveryLocation] = useStoredState(
    "location",
    DEFAULT_LOCATION,
  );
  const [orders, setOrders] = useStoredState("orders", []);

  const value = useMemo(() => {
    const saveProfile = (profile) => {
      setProfiles((all) => ({ ...all, [profile.email]: profile }));
      setUser(profile);
      return profile;
    };
    const email = user?.email ?? null;

    return {
      user,
      loggedInUser: user?.name,
      setUserName: (name) => user && saveProfile({ ...user, name }),
      updateProfile: (changes) => user && saveProfile({ ...user, ...changes }),
      signUp: ({ name, email, phone }) =>
        saveProfile({ name, email: email.toLowerCase(), phone }),
      logIn: (address) => {
        const key = address.toLowerCase();
        return saveProfile(
          profiles[key] || { name: nameFromEmail(key), email: key, phone: "" },
        );
      },
      logOut: () => setUser(null),
      deliveryLocation,
      setDeliveryLocation,
      orders: orders.filter((order) => order.email === email),
      saveOrder: (order) => setOrders((all) => [{ ...order, email }, ...all]),
    };
  }, [user, profiles, deliveryLocation, orders]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserProvider;
