import { useDispatch, useSelector } from "react-redux";
import { Check } from "lucide-react";
import { applyCoupon } from "../utils/cartSlice";
import { COUPONS } from "../utils/coupons";
import { photoUrl } from "../utils/images";
import { useToast } from "../utils/ToastContext";
import DishImage from "./DishImage";

const OFFERS = [
  {
    coupon: COUPONS.FOODIE50,
    heading: "Half off your first cravings",
    photo: "burgerBeef",
    className: "bg-brand-600 text-white md:col-span-2",
    photoClass: "-right-10 h-56 w-56",
    codeClass: "bg-white text-brand-700 hover:bg-cream-100",
  },
  {
    coupon: COUPONS.FREEDEL,
    heading: "Delivery is on us",
    photo: "momoPlatter",
    className: "bg-ink text-white",
    photoClass: "-right-[4.5rem] h-44 w-44",
    codeClass: "bg-white text-ink hover:bg-cream-100",
  },
  {
    coupon: COUPONS.FEAST20,
    heading: "Feeding the family?",
    photo: "biryaniVeg",
    className: "bg-cream-300 text-ink",
    photoClass: "-right-[4.5rem] h-44 w-44",
    codeClass: "bg-ink text-white hover:bg-ink-800",
  },
];

const describe = ({ title, detail, minOrder, freeDelivery }) =>
  freeDelivery
    ? `${title} on orders above ₹${minOrder}`
    : `${title}, ${detail}, on orders above ₹${minOrder}`;

const OfferBanners = () => {
  const dispatch = useDispatch();
  const showToast = useToast();
  const appliedCode = useSelector((store) => store.cart.coupon);

  return (
    <section aria-labelledby="offers-title">
      <h2 id="offers-title" className="section-title">
        Offers for today
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {OFFERS.map(({ coupon, heading, photo, className, photoClass, codeClass }) => {
          const isApplied = appliedCode === coupon.code;
          return (
            <article
              key={coupon.code}
              className={`relative flex min-h-[15rem] overflow-hidden rounded-3xl ${className}`}
            >
              <div className="relative z-10 flex w-[62%] flex-col items-start p-6">
                <h3 className="text-2xl font-bold leading-tight">{heading}</h3>
                <p className="mt-2 text-sm">{describe(coupon)}</p>
                <button
                  type="button"
                  disabled={isApplied}
                  onClick={() => {
                    dispatch(applyCoupon(coupon.code));
                    showToast(`${coupon.code} is saved to your cart`);
                  }}
                  className={`btn mt-auto !px-4 disabled:!opacity-100 ${codeClass}`}
                >
                  {isApplied && <Check className="h-4 w-4" aria-hidden="true" />}
                  {isApplied ? `${coupon.code} applied` : `Use ${coupon.code}`}
                </button>
              </div>
              <DishImage
                src={photoUrl(photo)}
                width={500}
                height={500}
                className={`absolute top-1/2 -translate-y-1/2 rounded-full ${photoClass}`}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default OfferBanners;
