import { useContext, useState } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import UserContext from "../utils/UserContext";
import { useToast } from "../utils/ToastContext";
import { photoUrl } from "../utils/images";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";
import {
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
} from "../utils/validators";
import DishImage from "./DishImage";
import FormField from "./FormField";

const LOGIN_RULES = { email: validateEmail, password: validatePassword };
const SIGNUP_RULES = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  password: validatePassword,
};
const EMPTY = { name: "", email: "", phone: "", password: "" };

const Login = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isSignup = searchParams.get("mode") === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const { user, logIn, signUp } = useContext(UserContext);
  const showToast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from ?? "/";
  const { formRef, field, handleSubmit, setErrors } = useForm(
    EMPTY,
    isSignup ? SIGNUP_RULES : LOGIN_RULES,
  );
  usePageTitle(isSignup ? "Sign up" : "Login");

  if (user) {
    return <Navigate to={returnTo === "/login" ? "/" : returnTo} replace />;
  }

  const switchMode = (mode) => {
    setErrors({});
    setSearchParams(mode === "signup" ? { mode } : {}, {
      replace: true,
      state: location.state,
      preventScrollReset: true,
    });
  };

  const onSubmit = ({ name, email, phone }) => {
    const profile = isSignup
      ? signUp({ name: name.trim(), email: email.trim(), phone })
      : logIn(email.trim());
    showToast(`Welcome, ${profile.name.split(" ")[0]}`);
    navigate(returnTo, { replace: true });
  };

  return (
    <div className="shell py-8 sm:py-12">
      <div className="panel mx-auto grid max-w-5xl overflow-hidden md:grid-cols-2">
        <DishImage
          src={photoUrl("biryaniVeg")}
          width={900}
          height={1100}
          eager
          className="hidden h-full w-full md:block"
        />
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-ink-600">
            {isSignup
              ? "Save your details for faster checkout."
              : "Log in to see your orders and check out faster."}
          </p>

          <div className="mt-6 grid grid-cols-2 rounded-full bg-cream-200 p-1">
            {[
              ["login", "Login"],
              ["signup", "Sign up"],
            ].map(([mode, label]) => {
              const isActive = isSignup === (mode === "signup");
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => switchMode(mode)}
                  className={`rounded-full py-2.5 text-sm font-semibold transition-colors ${
                    isActive ? "bg-white shadow-card" : "text-ink-600 hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 space-y-4"
          >
            {isSignup && (
              <FormField label="Full name" autoComplete="name" {...field("name")} />
            )}
            <FormField
              label="Email"
              type="email"
              autoComplete="email"
              {...field("email")}
            />
            {isSignup && (
              <FormField
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                {...field("phone")}
              />
            )}
            <FormField
              label="Password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              hint={isSignup ? "At least 8 characters." : undefined}
              {...field("password")}
            >
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((shown) => !shown)}
                className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-500 hover:text-ink"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </FormField>
            <button type="submit" className="btn-primary w-full !py-3.5 !text-base">
              {isSignup ? "Create account" : "Login"}
            </button>
          </form>
          <p className="mt-5 text-sm text-ink-500">
            Demo sign-in: your profile stays in this browser, and your password
            is never checked or saved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
