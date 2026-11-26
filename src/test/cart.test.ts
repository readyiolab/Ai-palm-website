import { describe, it, expect, beforeEach } from "vitest";
import { useCart } from "@/hooks/useCart";
import { getShipping, getTotal } from "@/lib/shipping";
import { products, Product } from "@/data/products";

const arcPendant = products.find((p) => p.id === "arc-pendant") as Product; // $485
const orbLamp = products.find((p) => p.id === "orb-table-lamp") as Product; // $295

const reset = () => {
  useCart.setState({ items: [] });
};

describe("bag", () => {
  beforeEach(reset);

  it("adds a product with the chosen quantity", () => {
    useCart.getState().addItem(arcPendant, 2);

    const { items } = useCart.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe("arc-pendant");
    expect(items[0].quantity).toBe(2);
    expect(useCart.getState().getItemCount()).toBe(2);
  });

  it("defaults to one item when no quantity is given", () => {
    useCart.getState().addItem(arcPendant);
    expect(useCart.getState().getItemCount()).toBe(1);
  });

  it("raises the quantity instead of adding a duplicate line", () => {
    useCart.getState().addItem(arcPendant, 1);
    useCart.getState().addItem(arcPendant, 3);

    const { items } = useCart.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(4);
  });

  it("never lets one line exceed 10", () => {
    useCart.getState().addItem(arcPendant, 8);
    useCart.getState().addItem(arcPendant, 5);
    expect(useCart.getState().items[0].quantity).toBe(10);

    useCart.getState().updateQuantity(arcPendant.id, 99);
    expect(useCart.getState().items[0].quantity).toBe(10);
  });

  it("drops the line when the quantity falls below 1", () => {
    useCart.getState().addItem(arcPendant, 2);
    useCart.getState().updateQuantity(arcPendant.id, 0);
    expect(useCart.getState().items).toHaveLength(0);
  });

  it("removes only the chosen product", () => {
    useCart.getState().addItem(arcPendant, 1);
    useCart.getState().addItem(orbLamp, 1);
    useCart.getState().removeItem(arcPendant.id);

    const { items } = useCart.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe("orb-table-lamp");
  });

  it("multiplies price by quantity for the subtotal", () => {
    useCart.getState().addItem(arcPendant, 2); // 2 × 485
    useCart.getState().addItem(orbLamp, 3); // 3 × 295
    expect(useCart.getState().getSubtotal()).toBe(970 + 885);
  });

  it("empties the bag on clear", () => {
    useCart.getState().addItem(arcPendant, 2);
    useCart.getState().clearCart();
    expect(useCart.getState().items).toHaveLength(0);
    expect(useCart.getState().getSubtotal()).toBe(0);
  });
});

describe("shipping rule", () => {
  it("charges the flat $25 at the $500 threshold", () => {
    expect(getShipping(500)).toBe(25);
    expect(getShipping(85)).toBe(25);
  });

  it("ships free above $500", () => {
    expect(getShipping(501)).toBe(0);
    expect(getShipping(1350)).toBe(0);
  });

  it("adds shipping into the total", () => {
    expect(getTotal(85)).toBe(110);
    expect(getTotal(1350)).toBe(1350);
  });
});
