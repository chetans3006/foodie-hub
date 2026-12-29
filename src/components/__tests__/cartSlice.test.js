import reducer, {
  addItem,
  applyCoupon,
  clearItem,
  deleteItem,
  removeItem,
  selectBill,
  selectCartCount,
} from "../../utils/cartSlice";

const pizza = { id: 1, restaurantId: "101", name: "Margherita Pizza", price: 199 };
const biryani = { id: 1, restaurantId: "102", name: "Chicken Dum Biryani", price: 349 };

const run = (...actions) => ({
  cart: actions.reduce(reducer, { items: [], coupon: null }),
});

describe("cart", () => {
  it("adds the same dish as a quantity", () => {
    const store = run(addItem(pizza), addItem(pizza));
    expect(store.cart.items).toHaveLength(1);
    expect(selectCartCount(store)).toBe(2);
  });

  it("keeps dishes with the same id from different restaurants apart", () => {
    const store = run(addItem(pizza), addItem(biryani), removeItem(pizza));
    expect(store.cart.items.map((item) => item.name)).toEqual([biryani.name]);
  });

  it("removes the latest item when no dish is given", () => {
    const store = run(addItem(pizza), addItem(biryani), removeItem());
    expect(store.cart.items.map((item) => item.name)).toEqual([pizza.name]);
  });

  it("deletes a dish at any quantity and clears the cart", () => {
    expect(
      run(addItem(pizza), addItem(pizza), deleteItem(pizza)).cart.items,
    ).toHaveLength(0);
    expect(run(addItem(pizza), clearItem()).cart.items).toHaveLength(0);
  });

  it("adds delivery and GST to the bill", () => {
    expect(selectBill(run(addItem(pizza)))).toMatchObject({
      subtotal: 199,
      delivery: 29,
      tax: 10,
      total: 238,
    });
  });

  it("caps a percentage coupon", () => {
    expect(
      selectBill(run(addItem(biryani), applyCoupon("foodie50"))),
    ).toMatchObject({ discount: 100, tax: 12, total: 290 });
  });

  it("holds a coupon back until the minimum order is met", () => {
    expect(
      selectBill(run(addItem(pizza), applyCoupon("FREEDEL"))),
    ).toMatchObject({ couponActive: false, couponShortfall: 100, delivery: 29 });
  });

  it("ignores unknown coupons", () => {
    expect(run(addItem(pizza), applyCoupon("NOPE")).cart.coupon).toBeNull();
  });
});
