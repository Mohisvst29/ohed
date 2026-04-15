export const addToCart = (product, quantity = 1) => {
  const cart = getCart();
  const existingItemIndex = cart.findIndex((item) => item.id === product.id);

  if (existingItemIndex > -1) {
    // Item already exists, update quantity
    cart[existingItemIndex].quantity += quantity;
  } else {
    // New item, add to cart
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      quantity: quantity,
    });
  }

  saveCart(cart);
  return cart;
};

// Cart functionality with localStorage

const CART_KEY = "water_cart";

// Get cart from localStorage
export const getCart = () => {
  if (typeof window === "undefined") return [];
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error("Error getting cart:", error);
    return [];
  }
};

// Save cart to localStorage
const saveCart = (cart) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    // Dispatch custom event for cart updates
    window.dispatchEvent(new CustomEvent("cartUpdated"));
  } catch (error) {
    console.error("Error saving cart:", error);
  }
};

// Update item quantity in cart
export const updateCartQuantity = (productId, newQuantity) => {
  const cart = getCart();
  const itemIndex = cart.findIndex((item) => item.id === productId);

  if (itemIndex > -1) {
    if (newQuantity <= 0) {
      // Remove item if quantity is 0 or less
      cart.splice(itemIndex, 1);
    } else {
      cart[itemIndex].quantity = newQuantity;
    }
    saveCart(cart);
  }
  return cart;
};

// Remove item from cart
export const removeFromCart = (productId) => {
  const cart = getCart();
  const filteredCart = cart.filter((item) => item.id !== productId);
  saveCart(filteredCart);
  return filteredCart;
};

// Clear entire cart
export const clearCart = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CART_KEY);
  window.dispatchEvent(new CustomEvent("cartUpdated"));
};

// Get cart total
export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

// Get cart item count
export const getCartItemCount = () => {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
};

// Check if item is in cart
export const isInCart = (productId) => {
  const cart = getCart();
  return cart.some((item) => item.id === productId);
};

// Get specific item from cart
export const getCartItem = (productId) => {
  const cart = getCart();
  return cart.find((item) => item.id === productId);
};
