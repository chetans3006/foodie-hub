import { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { Header } from "./components/Header";
import Body from "./components/Body";
import Cart from "./components/Cart";
import CartBar from "./components/CartBar";
import ChatWidget from "./components/ChatWidget";
import Error from "./components/Error";
import Footer from "./components/Footer";
import Restaurantmenu from "./components/Restaurantmenu";
import Shimmer from "./components/Shimmer";
import ToastProvider from "./components/ToastProvider";
import appStore from "./utils/appStore";
import UserProvider from "./utils/UserProvider";
import "./index.css";

const About = lazy(() => import("./components/About"));
const Account = lazy(() => import("./components/Account"));
const Checkout = lazy(() => import("./components/Checkout"));
const Contact = lazy(() => import("./components/Contact"));
const Grocery = lazy(() => import("./components/Grocery"));
const Login = lazy(() => import("./components/Login"));

const AppLayout = () => {
  const { pathname } = useLocation();

  return (
    <Provider store={appStore}>
      <UserProvider>
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <motion.main
                key={pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex-1"
              >
                <Suspense fallback={<Shimmer />}>
                  <Outlet />
                </Suspense>
              </motion.main>
              <Footer />
              <CartBar />
              <ChatWidget />
            </div>
            <ScrollRestoration />
          </ToastProvider>
        </MotionConfig>
      </UserProvider>
    </Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/grocery", element: <Grocery /> },
      { path: "/cart", element: <Cart /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/login", element: <Login /> },
      { path: "/account", element: <Account /> },
      { path: "/restaurants/:id", element: <Restaurantmenu /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
