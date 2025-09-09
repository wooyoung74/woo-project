import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, Typography, Box, useMediaQuery, useTheme, Card, CardContent
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const BoardPage = ({ setNavValue }) => {
  const { category } = useParams();

  let titleNm = "";

  if(category === "c1"){
    titleNm = "모든이야기";
  }else if(category === "c2"){
    titleNm = "영화이야기";
  }else if(category === "c3"){
    titleNm = "게임이야기";
  }else if(category === "c4"){
    titleNm = "음악이야기";
  }
  const navigate = useNavigate();
  const [post, setPost] = useState([]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');

    fetch(`${BACKEND_API_BASE_URL}/post/findall/${category}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((res) => setPost(res));
  }, [category]);

  const writeBoard = () => {
    setNavValue(null); // 선택 해제
    navigate("/writeboard/"+category);
  };
  const rowClick = (id) => navigate(`/detailpage/${id}`);

  return (
    <Box
      sx={{
        maxWidth: 1024,
        mx: 'auto',
        px: 2,
        py: 4,
        fontFamily: `'Noto Sans KR', sans-serif`,
      }}
    >
      <Typography
        variant={isMobile ? "h5" : "h4"}
        align="center"
        gutterBottom
        sx={{ fontWeight: 700, color: '#1976d2' }}
      >
        {titleNm}
      </Typography>

      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={writeBoard}
          sx={{
            fontSize: isMobile ? '0.75rem' : '0.875rem',
            padding: isMobile ? '6px 12px' : '8px 16px',
            borderRadius: 2,
            textTransform: 'none',
          }}
        >
          글쓰기
        </Button>
      </Box>

      {/* 모바일: 카드형 리스트 / PC: 테이블 */}
      {isMobile ? (
        post.length === 0 ? (
          <Typography align="center" sx={{ mt: 4, fontStyle: 'italic' }}>
            게시물이 없습니다.
          </Typography>
        ) : (
          <Box display="flex" flexDirection="column" gap={2}>
            {post.map((row) => (
              <Card
                key={row.id}
                variant="outlined"
                onClick={() => rowClick(row.id)}
                sx={{
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  '&:hover': {
                    backgroundColor: '#f0f8ff',
                  },
                }}
              >
                <CardContent>
                  <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                    {row.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    작성자: {row.author}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    작성일: {row.createdAt}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )
      ) : (
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            overflowX: 'auto', // 스크롤 막기
          }}
        >
          <Table size="medium" sx={{ minWidth: 600 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>제목</TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>작성자</TableCell>
                <TableCell align="center" sx={{ fontWeight: 'bold' }}>작성일</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {post.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 4, fontStyle: 'italic' }}>
                    게시물이 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                post.map((row) => (
                  <TableRow
                    key={row.id}
                    hover
                    onClick={() => rowClick(row.id)}
                    sx={{
                      cursor: 'pointer',
                      transition: 'background 0.2s',
                      '&:hover': {
                        backgroundColor: '#e3f2fd',
                      },
                    }}
                  >
                    <TableCell align="center" sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {row.title.length > 30 ? `${row.title.slice(0, 30)}...` : row.title}
                    </TableCell>
                    <TableCell align="center">{row.author}</TableCell>
                    <TableCell align="center">{row.createdAt}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default BoardPage;