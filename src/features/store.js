import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/addtocart'
import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: [] },
  reducers: {
    toggleWishlistItem: (state, action) => {
      const exists = state.items.some((item) => item.id === action.payload.id)
      state.items = exists
        ? state.items.filter((item) => item.id !== action.payload.id)
        : [...state.items, action.payload]
    },
    removeWishlistItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
  },
})

const compareSlice = createSlice({
  name: 'compare',
  initialState: { items: [] },
  reducers: {
    toggleCompareItem: (state, action) => {
      const exists = state.items.some((item) => item.id === action.payload.id)
      state.items = exists
        ? state.items.filter((item) => item.id !== action.payload.id)
        : [...state.items, action.payload]
    },
    removeCompareItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
  },
})

const readPersistedState = () => {
  try {
    const saved = localStorage.getItem('cilicon-store')
    if (!saved) return undefined

    const stored = JSON.parse(saved)
    const legacyCart = stored.cartStore?.value
    const cartItems = Array.isArray(stored.cartStore?.items)
      ? stored.cartStore.items
      : Array.isArray(legacyCart)
        ? legacyCart
        : legacyCart?.id
          ? [legacyCart]
          : []

    return {
      cartStore: {
        items: cartItems.map((item) => ({ ...item, quantity: Math.max(1, item.quantity || 1) })),
      },
      wishlistStore: {
        items: Array.isArray(stored.wishlistStore?.items) ? stored.wishlistStore.items : [],
      },
      compareStore: {
        items: Array.isArray(stored.compareStore?.items) ? stored.compareStore.items : [],
      },
    }
  } catch (error) {
    console.error('Unable to restore saved shopping data.', error)
    return undefined
  }
}

export const { toggleWishlistItem, removeWishlistItem } = wishlistSlice.actions
export const { toggleCompareItem, removeCompareItem } = compareSlice.actions

export const store = configureStore({
  reducer: {
    cartStore: cartReducer,
    wishlistStore: wishlistSlice.reducer,
    compareStore: compareSlice.reducer,
  },
  preloadedState: readPersistedState(),
})

store.subscribe(() => {
  try {
    const { cartStore, wishlistStore, compareStore } = store.getState()
    localStorage.setItem('cilicon-store', JSON.stringify({ cartStore, wishlistStore, compareStore }))
  } catch (error) {
    console.error('Unable to save shopping data on this device.', error)
  }
})