import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const server = "http://localhost:8000/api/users";

const initialState = {
  user: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: ""
};

export const register = createAsyncThunk(
  "user/register",
  async (user) => {
    try {
      const response = await fetch(server, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(user),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.log(error)
    }
  }
)

export const login = createAsyncThunk(
  "user/login",
  async (user) => {
    try {
      const response = await fetch(`${server}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(user),
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.log(error)
    }
  }
)

const useSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
    .addCase(register.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(register.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
    })
    .addCase(register.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.error.message;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.isLoading = false;
      state.user = action.payload
    });
  },
});

export default useSlice.reducer