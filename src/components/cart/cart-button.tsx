"use client";

import { ShoppingCartIcon } from "@/components/icons/site-icons";
import { useCart } from "@/components/cart/cart-provider";

export function CartButton() {
  const { itemCount, isOpen, openCart } = useCart();

  return (
    <button
      className="cart-trigger"
      type="button"
      aria-label={`Abrir carrinho, ${itemCount} ${itemCount === 1 ? "item" : "itens"}`}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      onClick={openCart}
    >
      <ShoppingCartIcon className="cart-trigger-icon" />
      {itemCount > 0 && (
        <span className="cart-count-badge" aria-hidden="true">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </button>
  );
}
