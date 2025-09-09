import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchWithAccess } from "../util/fetchUtil";
import { useDispatch } from "react-redux";
import { setUserInfo } from "../store/userSlice";

import {
  TextField,
  Button,
  Box,
  Paper,
  Typography,
  Stack,
  IconButton,
  InputAdornment,
  FormControlLabel,
  Checkbox,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 상태 정의
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberId, setRememberId] = useState(false);
  const [error, setError] = useState("");

  // 컴포넌트 마운트 시 localStorage에 저장된 아이디 불러오기
  useEffect(() => {
    const savedUsername = localStorage.getItem("rememberedUsername");
    if (savedUsername) {
      setUsername(savedUsername);
      setRememberId(true);
    }
  }, []);

  // 비밀번호 보기 토글
  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  // 로그인 처리
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (username === "" || password === "") {
      setError("아이디와 비밀번호를 입력하세요.");
      return;
    }

    try {
      const res = await fetch(`${BACKEND_API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) throw new Error("로그인 실패");

      const data = await res.json();
      userSearch(data);

      // 아이디 저장/삭제 처리
      if (rememberId) {
        localStorage.setItem("rememberedUsername", username);
      } else {
        localStorage.removeItem("rememberedUsername");
      }
    } catch (err) {
      setError("아이디 또는 비밀번호가 틀렸습니다.");
    }
  };

  // 사용자 정보 요청 후 저장
  const userSearch = async (data) => {
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    const resUser = await fetchWithAccess("login", `${BACKEND_API_BASE_URL}/user`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const userData = await resUser.json();
    sessionStorage.setItem("userName", userData.username);
    dispatch(setUserInfo(userData));
    navigate("/main");
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Paper elevation={3} sx={{ padding: 4, width: 400 }}>
        <Typography variant="h5" align="center" gutterBottom>
          로그인
        </Typography>

        <form onSubmit={handleLogin}>
          <Stack spacing={2}>
            <TextField
              label="아이디"
              fullWidth
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <TextField
              label="비밀번호"
              type={showPassword ? "text" : "password"}
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePassword} edge="end" size="small">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* 👇 아이디 기억하기 체크박스 왼쪽 정렬 */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberId}
                  onChange={(e) => setRememberId(e.target.checked)}
                  color="primary"
                />
              }
              label="아이디 기억하기"
              sx={{ alignSelf: "flex-start", marginTop: "-8px" }}
            />

            <Box display="flex" justifyContent="flex-end">
              <Button type="submit" variant="contained" color="primary">
                로그인
              </Button>
            </Box>

            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}
          </Stack>
        </form>

        <Box mt={3} textAlign="center">
          <Button component={Link} to="/join" variant="text">
            회원가입
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default LoginPage;