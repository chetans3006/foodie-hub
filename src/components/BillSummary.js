import { useSelector } from "react-redux";
import { selectBill } from "../utils/cartSlice";

const Row = ({ label, children, className = "" }) => (
  <div className={`flex justify-between gap-4 ${className}`}>
    <dt>{label}</dt>
    <dd className="tabular-nums">{children}</dd>
  </div>
);

const BillSummary = () => {
  const bill = useSelector(selectBill);

  return (
    <dl className="space-y-2.5 text-sm text-ink-600">
      <Row label="Subtotal">₹{bill.subtotal}</Row>
      {bill.discount > 0 && (
        <Row label={`Discount (${bill.coupon.code})`} className="font-semibold text-leaf">
          −₹{bill.discount}
        </Row>
      )}
      <Row label="Delivery fee">
        {bill.delivery ? (
          `₹${bill.delivery}`
        ) : (
          <span className="font-semibold text-leaf">Free</span>
        )}
      </Row>
      <Row label="GST (5%)">₹{bill.tax}</Row>
      <Row
        label="Total"
        className="border-t border-ink/10 pt-4 font-display !text-xl font-bold text-ink"
      >
        ₹{bill.total}
      </Row>
    </dl>
  );
};

export default BillSummary;
