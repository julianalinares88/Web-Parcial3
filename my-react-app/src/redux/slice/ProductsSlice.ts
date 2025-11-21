import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Product = {
  id: number;
  image: string
  title: string;
  price: string;
  description: string,
  category:string
  
};

type InitialState = {
  products: Product[];
};

//Estado inicial
const initialState: InitialState = {
  products: [],
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    saveProducts: (state, action: PayloadAction<Product[]>) => { 
      state.products = action.payload;
    },

    addProduct: (state, action: PayloadAction<Product>) => { 
      state.products = [...state.products, action.payload];
    },

    deleteProduct: (state, action: PayloadAction<number>) => { 
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
    },

   
  },
});

export const { saveProducts, addProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;