import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import useForm from "../utils/useForm";
import usePageTitle from "../utils/usePageTitle";
import { validateEmail, validateName } from "../utils/validators";
import FormField from "./FormField";

const RULES = {
  name: validateName,
  email: validateEmail,
  message: (value) =>
    value.trim().length < 10 ? "Tell us a little more, at least 10 characters." : "",
};

const Contact = () => {
  const [sentBy, setSentBy] = useState(null);
  const { formRef, field, handleSubmit, setValues } = useForm(
    { name: "", email: "", message: "" },
    RULES,
  );
  usePageTitle("Contact us");

  // There is no inbox behind this form yet. Send the values from here.
  const onSubmit = ({ name }) => {
    setSentBy(name.trim().split(" ")[0]);
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <div className="shell grid gap-10 py-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-16">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Contact us
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-600">
          Questions, feedback, or a restaurant you wish we had? Write to us. We
          value your input and are here to help.
        </p>
      </div>

      <div className="panel p-6 sm:p-8">
        {sentBy ? (
          <div role="status" className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-leaf" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl font-bold">
              Thanks, {sentBy}
            </p>
            <p className="mt-2 text-ink-600">Your message looks good to go.</p>
            <button
              type="button"
              className="btn-outline mt-6"
              onClick={() => setSentBy(null)}
            >
              Write another
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <FormField label="Name" autoComplete="name" {...field("name")} />
            <FormField
              label="Email"
              type="email"
              autoComplete="email"
              {...field("email")}
            />
            <FormField as="textarea" rows={5} label="Message" {...field("message")} />
            <button type="submit" className="btn-primary w-full !py-3.5 !text-base">
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
