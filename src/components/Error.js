import { useRouteError } from "react-router-dom";
import EmptyState from "./EmptyState";
import Logo from "./Logo";

const Error = () => {
  const error = useRouteError();
  console.error(error);
  const isNotFound = error?.status === 404;

  return (
    <main className="shell flex min-h-screen flex-col items-center justify-center gap-10 py-10">
      <Logo />
      <EmptyState
        as="h1"
        title={isNotFound ? "This page is off the menu" : "Something went wrong"}
        text={
          isNotFound
            ? "We could not find the page you were looking for."
            : "The page hit an error. Reloading usually fixes it."
        }
      >
        <a href="/" className="btn-primary">
          Go to homepage
        </a>
      </EmptyState>
      {error?.status && (
        <p className="text-sm text-ink-500">
          Error {error.status} {error.statusText}
        </p>
      )}
    </main>
  );
};

export default Error;
