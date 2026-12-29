import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TicketPercent } from "lucide-react";
import { applyCoupon, removeCoupon, selectBill } from "../utils/cartSlice";
import { COUPONS, findCoupon } from "../utils/coupons";

const CouponForm = () => {
  const dispatch = useDispatch();
  const { coupon, couponActive, couponShortfall } = useSelector(selectBill);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const apply = (value) => {
    if (!findCoupon(value)) {
      setError("That code is not valid. Pick one of the offers below.");
      return;
    }
    setError("");
    setCode("");
    dispatch(applyCoupon(value));
  };

  if (coupon) {
    return (
      <div
        className={`flex items-center gap-3 rounded-2xl p-4 text-sm ${
          couponActive ? "bg-leaf-50" : "bg-cream-200"
        }`}
      >
        <TicketPercent className="h-5 w-5 shrink-0" aria-hidden="true" />
        <p className="flex-1">
          <span className="block font-bold">{coupon.code}</span>
          {couponActive
            ? `${coupon.title} applied`
            : `Add ₹${couponShortfall} more to use this offer`}
        </p>
        <button
          type="button"
          onClick={() => dispatch(removeCoupon())}
          className="font-semibold underline underline-offset-4"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <div>
      <form
        noValidate
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          apply(code);
        }}
      >
        <input
          aria-label="Coupon code"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "coupon-error" : undefined}
          placeholder="Coupon code"
          className={`field uppercase placeholder:normal-case ${error ? "field-invalid" : ""}`}
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setError("");
          }}
        />
        <button type="submit" className="btn-dark">
          Apply
        </button>
      </form>
      {error && (
        <p id="coupon-error" role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {Object.values(COUPONS).map((offer) => (
          <button
            key={offer.code}
            type="button"
            onClick={() => apply(offer.code)}
            title={`${offer.title} ${offer.detail}`}
            className="rounded-lg border border-dashed border-brand-600/50 px-2.5 py-1.5 text-xs font-bold text-brand-600 transition-colors hover:bg-brand-50"
          >
            {offer.code}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CouponForm;
