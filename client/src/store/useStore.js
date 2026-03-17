import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set, get) => ({
      // ─── Cart ───────────────────────────────────────────────────────────
      cart: [],

      addToCart: (product, selectedSize, selectedColor) => {
        const { cart } = get()
        const key = `${product._id}-${selectedSize}-${selectedColor}`
        const existing = cart.find((item) => item.key === key)
        if (existing) {
          set({
            cart: cart.map((item) =>
              item.key === key ? { ...item, quantity: item.quantity + 1 } : item
            ),
          })
        } else {
          set({
            cart: [
              ...cart,
              {
                key,
                product,
                selectedSize,
                selectedColor,
                quantity: 1,
              },
            ],
          })
        }
      },

      removeFromCart: (key) => {
        set({ cart: get().cart.filter((item) => item.key !== key) })
      },

      updateQuantity: (key, quantity) => {
        if (quantity < 1) {
          get().removeFromCart(key)
          return
        }
        set({
          cart: get().cart.map((item) =>
            item.key === key ? { ...item, quantity } : item
          ),
        })
      },

      clearCart: () => set({ cart: [] }),

      cartTotal: () =>
        get().cart.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),

      cartCount: () =>
        get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // ─── Cart Drawer ─────────────────────────────────────────────────────
      isCartOpen: false,
      setCartOpen: (val) => set({ isCartOpen: val }),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      // ─── User / Auth ─────────────────────────────────────────────────────
      user: null,
      token: null,

      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),

      login: (user, token) => set({ user, token }),

      logout: () => set({ user: null, token: null, cart: [] }),

      // ─── Wishlist ─────────────────────────────────────────────────────────
      wishlist: [],

      addToWishlist: (product) => {
        const { wishlist } = get()
        if (!wishlist.find((p) => p._id === product._id)) {
          set({ wishlist: [...wishlist, product] })
        }
      },

      removeFromWishlist: (productId) => {
        set({ wishlist: get().wishlist.filter((p) => p._id !== productId) })
      },

      isWishlisted: (productId) =>
        get().wishlist.some((p) => p._id === productId),

      // ─── UI State ────────────────────────────────────────────────────────
      selectedFilters: {
        color: '',
        size: '',
        minPrice: 0,
        maxPrice: 200,
        sort: 'newest',
      },

      setFilter: (key, value) =>
        set((state) => ({
          selectedFilters: { ...state.selectedFilters, [key]: value },
        })),

      resetFilters: () =>
        set({
          selectedFilters: {
            color: '',
            size: '',
            minPrice: 0,
            maxPrice: 200,
            sort: 'newest',
          },
        }),
    }),
    {
      name: 'hippo-store',
      partialize: (state) => ({
        cart: state.cart,
        user: state.user,
        token: state.token,
        wishlist: state.wishlist,
      }),
    }
  )
)

export default useStore
