import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      if (credentials.username === 'jenya@gmail.com' && credentials.password === 'jenya123') {
        const mockResponse = {
          id: 999,
          username: 'jenya',
          email: 'jenya@gmail.com',
          firstName: 'Jenya',
          lastName: 'User',
          gender: 'female',
          image: 'https://dummyjson.com/icon/emilys/128',
          accessToken: 'mock-access-token-' + Date.now(),
          refreshToken: 'mock-refresh-token-' + Date.now()
        };
        localStorage.setItem('token', mockResponse.accessToken);
        return mockResponse;
      }
      const response = await axios.post('https://dummyjson.com/auth/login', credentials, {
        headers: { 'Content-Type': 'application/json' }
      });
      localStorage.setItem('token', response.data.accessToken);
      // dummyjson returns { id, username, email, firstName, lastName, gender, image, accessToken, refreshToken }
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data);
      } else {
        return rejectWithValue({ message: error.message });
      }
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user'); 
    },
    setUser: (state, action) => {
      state.user = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.accessToken;
        state.error = null;
        localStorage.setItem('user', JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
      });
  },
});

export const { logout, setUser } = authSlice.actions;
export default authSlice.reducer;
