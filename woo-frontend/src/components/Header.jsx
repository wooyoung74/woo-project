import React, { useEffect, useState } from "react";
import { fetchWithAccess } from "../util/fetchUtil";
import { useNavigate, useLocation, Link } from "react-router-dom";  // Link 추가
import { useSelector, useDispatch } from "react-redux";
import { clearUserInfo, setUserInfo } from "../store/userSlice";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useMediaQuery,
  useTheme,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MovieIcon from "@mui/icons-material/Movie";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import AllInclusiveIcon from "@mui/icons-material/AllInclusive";

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const Header = ({ navValue, setNavValue }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user);
  const [error, setError] = useState("");

  const userName = sessionStorage.getItem("userName");

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const userInfo = async () => {
      try {
        const res = await fetchWithAccess("main", `${BACKEND_API_BASE_URL}/user`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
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
    sessionStorage.removeItem("userName");
    dispatch(clearUserInfo());
    navigate("/login");
  };

  const handleNavChange = (event, newValue) => {
    setNavValue(newValue);
    const indexToPath = ["/board/c1", "/board/c2", "/board/c3", "/board/c4"];
    navigate(indexToPath[newValue]);
  };

  return (
    <>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            padding: isMobile ? "4px 12px" : "8px 24px",
            minHeight: "48px", // 높이 줄이기
          }}
        >
          <Typography
            variant={isMobile ? "h6" : "h5"}
            sx={{
              fontWeight: "bold",
              color: "#1976d2",
              cursor: "pointer",
              fontFamily: "'Noto Sans KR', serif",
              letterSpacing: "0.05em",
            }}
            onClick={() => {
              navigate("/main");
              setNavValue(null); // 로고 클릭 시도 선택 해제
            }}
          >
            Our Story
          </Typography>

          <Box display="flex" alignItems="center" gap={isMobile ? 1 : 2}>
            {isAuthenticated && userName && (
              <Box display="flex" alignItems="center" gap={1}>
                <AccountCircleIcon fontSize="small" color="action" />
                {!isMobile && (
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {userName} 님
                  </Typography>
                )}
              </Box>
            )}

            <Button
              variant={isMobile ? "text" : "outlined"}
              color="error"
              size="small"
              startIcon={!isMobile && <LogoutIcon />}
              onClick={handleLogout}
              sx={{
                fontSize: isMobile ? "0.75rem" : "0.85rem",
                minWidth: isMobile ? "auto" : "80px",
                padding: isMobile ? "6px 8px" : "6px 16px",
              }}
            >
              {isMobile ? <LogoutIcon fontSize="small" /> : "로그아웃"}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Paper elevation={2}>
        <BottomNavigation value={navValue} onChange={handleNavChange} showLabels>
          <BottomNavigationAction label="모든" icon={<AllInclusiveIcon />} />
          <BottomNavigationAction label="영화" icon={<MovieIcon />} />
          <BottomNavigationAction label="게임" icon={<SportsEsportsIcon />} />
          <BottomNavigationAction label="음악" icon={<MusicNoteIcon />} />
        </BottomNavigation>
      </Paper>
    </>
  );
};

export default Header;