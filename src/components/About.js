import { photoUrl } from "../utils/images";
import usePageTitle from "../utils/usePageTitle";
import DishImage from "./DishImage";
import UserClass from "./UserClass";

const About = () => {
  usePageTitle("About us");

  return (
    <div className="shell py-10 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            We think dinner should be the easy part
          </h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-600">
            We are a team of passionate food lovers. Our mission is to connect
            food enthusiasts with the finest restaurants in town, offering a
            diverse range of cuisines and exceptional service. Whether you're
            looking for a cozy cafe or a full dhaba spread, we've got you
            covered.
          </p>
        </div>
        <DishImage
          src={photoUrl("thali")}
          alt="A thali with curries, rice and bread"
          width={1100}
          height={800}
          eager
          className="aspect-[4/3] w-full rounded-[2rem]"
        />
      </div>

      <section className="mt-16 border-t border-ink/10 pt-10">
        <h2 className="section-title mb-6">Meet the team</h2>
        <UserClass name="Chetan Sharma" location="Rahon" />
      </section>
    </div>
  );
};

export default About;
