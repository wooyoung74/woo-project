import { useState } from "react";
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
  Stack
} from "@mui/material";

// .env로 부터 백엔드 URL 받아오기
const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const LoginPage = () => {

    const navigate = useNavigate();

    const dispatch = useDispatch();
    
    // 자체 로그인시 username/password 변수
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // 자체 로그인 이벤트
    const handleLogin = async (e) => {

        e.preventDefault();
        setError("");

        if (username === "" || password === "") {
            setError("아이디와 비밀번호를 입력하세요.");
            return;
        }

        // API 요청
        try {
            const res = await fetch(`${BACKEND_API_BASE_URL}/login`, {
                method: "POST",
                headers: {"Content-Type": "application/json",},
                credentials: "include",
                body: JSON.stringify({ username, password }),
            });

            if (!res.ok) throw new Error("로그인 실패");

            const data = await res.json();
            userSearch(data);
        } catch (err) {
        setError("아이디 또는 비밀번호가 틀렸습니다.");
        }

    };

    const userSearch = async (data) =>{
       
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        const resUser = await fetchWithAccess('login',`${BACKEND_API_BASE_URL}/user`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const userData = await resUser.json();
        sessionStorage.setItem('userName', userData.username);
        dispatch(setUserInfo(userData));
        navigate("/board");
    }

    // 페이지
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
                type="password"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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