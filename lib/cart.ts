export type CartItem = {
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
  farmName: string
  unit?: string
}

const CART_KEY = "rentree-cart"

function readCart(): CartItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(CART_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeCart(items: CartItem[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event("cart-updated"))
}

export function getCart(): CartItem[] {
  return readCart()
}

export function addToCart(item: Omit<CartItem, "quantity"> & { quantity?: number }) {
  const cart = readCart()
  const existing = cart.find((i) => i.productId === item.productId)
  if (existing) {
    existing.quantity += item.quantity ?? 1
  } else {
    cart.push({ ...item, quantity: item.quantity ?? 1 })
  }
  writeCart(cart)
}

export function removeFromCart(productId: string) {
  const cart = readCart().filter((i) => i.productId !== productId)
  writeCart(cart)
}

export function updateQuantity(productId: string, quantity: number) {
  const cart = readCart()
  const item = cart.find((i) => i.productId === productId)
  if (item) {
    if (quantity <= 0) {
      writeCart(cart.filter((i) => i.productId !== productId))
    } else {
      item.quantity = quantity
      writeCart(cart)
    }
  }
}

export function clearCart() {
  writeCart([])
}

export function getCartTotal(): number {
  return readCart().reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function getCartCount(): number {
  return readCart().reduce((sum, item) => sum + item.quantity, 0)
}
