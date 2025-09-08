import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, Typography, Box
} from '@mui/material';

// .env로 부터 백엔드 URL 받아오기
const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const BoardPage = () => {

    const navigate = useNavigate();

    const [post, setPost] = useState([]);

    useEffect(()=>{

        const accessToken = localStorage.getItem('accessToken');

        fetch(`${BACKEND_API_BASE_URL}/post/findall`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include' 
        })
        .then(
            res=> res.json()
        )
        .then(
            res=> {setPost(res)}
        );
    },[]);

    const writeBoard = () => {
        navigate("/writeboard");
    };

    const rowClick = (id) => {
        navigate(`/detailpage/${id}`);
    }
    return (
        <Box sx={{ maxWidth: 1000, margin: '0 auto', padding: 4 }}>
        {/* 전체 리스트 제목 */}
        <Typography variant="h4" align="center" gutterBottom>
            전체 리스트
        </Typography>

        {/* 글작성 버튼 우측 정렬 */}
        <Box display="flex" justifyContent="flex-end" mb={2}>
            <Button
            variant="outlined"
            color="secondary"
            size="small"
            onClick={writeBoard}
            >
            글작성
            </Button>
        </Box>

        {/* 테이블 */}
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="board table">
            <TableHead>
                <TableRow>
                <TableCell align="center"><strong>제목</strong></TableCell>
                <TableCell align="center"><strong>작성자</strong></TableCell>
                <TableCell align="center"><strong>작성일</strong></TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {post.map((row) => (
                <TableRow
                    key={row.id}
                    onClick={() => rowClick(row.id)}
                    sx={{
                    cursor: 'pointer',
                    '&:hover': {
                        backgroundColor: '#f5f5f5',
                    },
                    }}
                >
                    <TableCell align="center">{row.title}</TableCell>
                    <TableCell align="center">{row.author}</TableCell>
                    <TableCell align="center">{row.createdAt}</TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </TableContainer>
        </Box>
    );
    };

export default BoardPage;