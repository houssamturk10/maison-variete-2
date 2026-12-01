import { describe, expect, test } from "bun:test";
import { SEASONAL_PRODUCTS, getProductPrice } from "./catalog";

describe("seasonal items", () => {
  test("contains exactly two items at $10 each", () => {
    expect(SEASONAL_PRODUCTS).toHaveLength(2);
    expect(SEASONAL_PRODUCTS.map((product) => getProductPrice(product))).toEqual([10, 10]);
  });
  test("neither seasonal item offers add-ons", () => {
    expect(SEASONAL_PRODUCTS.map((product) => product.addOns)).toEqual([[], []]);
  });
  test("each item names its drink and the brownie cookie it comes with", () => {
    const [latte, matcha] = SEASONAL_PRODUCTS;
    expect(latte.name).toBe("Iced Caramel Brulée Latte");
    expect(matcha.name).toBe("Iced Caramel Brulée Matcha Latte");
    for (const product of SEASONAL_PRODUCTS) {
      expect(product.desc).toContain("sweet cream cold foam topped with torched sugar");
      expect(product.desc).toContain("Chocolate brownie cookie dipped in powdered sugar");
    }
    expect(latte.desc).toContain("caramel brulée latte");
    expect(matcha.desc).toContain("caramel brulée matcha latte");
  });
});