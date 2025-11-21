import { createSlice } from "@reduxjs/toolkit";

type UserType = "manager" | "customer"; //Creamos el usertype lo que quiere decir que va a ser el usuario, si manager o user

type InitialState = {
    userType: UserType;
}; //Tipamos el estado inicial

const initialState: InitialState = {
   userType: "customer", 
};

export const authSlice = createSlice({
  name: "role",
  initialState,
  reducers: {
    toggleUserType: (state) => {
        state.userType = state.userType === "customer" ? "manager" : "customer"
    },
  },
});

export const { toggleUserType } = authSlice.actions;
export default authSlice.reducer;