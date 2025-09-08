import { useEffect, useState } from "react";
import { fetchWithAccess } from "../util/fetchUtil";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { clearUserInfo, setUserInfo } from '../store/userSlice'; 
import { Button, Typography, Box } from '@mui/material';

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user); // userSet 제거
  const [error, setError] = useState('');

  // sessionStorage에서 유저 이름 가져오기
  const userName = sessionStorage.getItem('userName');

  useEffect(() => {
    const userInfo = async () => {
      try {
        const res = await fetchWithAccess('main', `${BACKEND_API_BASE_URL}/user`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) throw new Error("유저 정보 불러오기 실패");

        const userData = await res.json();
        dispatch(setUserInfo(userData));
      } catch (err) {
        setError("유저 정보를 불러오지 못했습니다.");
      }
    };

    userInfo();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    sessionStorage.removeItem("userName"); // 로그아웃 시 유저 이름도 제거
    dispatch(clearUserInfo());
    navigate("/login");
  };

  return (
    <Box
      display="flex"
      justifyContent="flex-end"
      alignItems="center"
      padding={2}
      bgcolor="#f5f5f5"
      borderBottom="1px solid #ddd"
    >
      {/* 유저 이름 표시 (sessionStorage 기반) */}
      {isAuthenticated && userName && (
        <Typography variant="body1" sx={{ marginRight: 2 }}>
          {userName} 님
        </Typography>
      )}

      <Button variant="outlined" color="error" size="small" onClick={handleLogout}>
        로그아웃
      </Button>
    </Box>
  );
};

export default Header;