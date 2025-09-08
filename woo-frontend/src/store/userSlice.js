import { createSlice } from '@reduxjs/toolkit';



const userSlice = createSlice({
  name: 'user',
  initialState: {
    userInfo: null, // 초기 유저 정보
    isAuthenticated: false,
  },
  reducers: {
    // 유저 정보 설정
    setUserInfo(state, action) {
      state.userInfo = action.payload;
      state.isAuthenticated = true;
    },
    // 유저 로그아웃
    clearUserInfo(state) {
      state.userInfo = null;
      state.isAuthenticated = false;
    },
    setUserFromStorage(state, action) {
      state.userInfo = action.payload;
      state.isAuthenticated = !!action.payload;
    },
  },
});

export const { setUserInfo, clearUserInfo } = userSlice.actions;
export default userSlice.reducer;