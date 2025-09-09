import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Paper,
  Typography,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArticleIcon from '@mui/icons-material/Article';
import PersonIcon from '@mui/icons-material/Person';

import MovieIcon from "@mui/icons-material/Movie";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import AllInclusiveIcon from "@mui/icons-material/AllInclusive";
import CategoryIcon from '@mui/icons-material/Category';

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const MainBoard = ({ setNavValue }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [posts, setPosts] = useState([]);
  const accessToken = localStorage.getItem('accessToken');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BACKEND_API_BASE_URL}/post/categori`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) throw new Error('카테고리 로딩 실패');
        const data = await response.json();
        setCategories(data);
        fetchMainBoard();
      } catch (error) {
        console.error('카테고리 불러오기 오류:', error);
      }
    };

    const fetchMainBoard = async () => {
      try {
        const response = await fetch(`${BACKEND_API_BASE_URL}/post/findaMainall`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) throw new Error('게시물 로딩 실패');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('게시물 불러오기 오류:', error);
      }
    };

    fetchCategories();
  }, []);

  const getPostsByCategory = (categoryKey) =>
    posts
      .filter((post) => post.categories === categoryKey)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

  const categoryToNavValue = {
    c1: 0,
    c2: 1,
    c3: 2,
    c4: 3,
  };

  const getCategoryIcon = (categoryKey) => {
    switch (categoryKey) {
      case 'c1':
        return <AllInclusiveIcon sx={{ mr: 1, fontSize: 22 }} />;
      case 'c2':
        return <MovieIcon sx={{ mr: 1, fontSize: 22 }} />;
      case 'c3':
        return <SportsEsportsIcon sx={{ mr: 1, fontSize: 22 }} />;
      case 'c4':
        return <MusicNoteIcon sx={{ mr: 1, fontSize: 22 }} />;
      default:
        return <CategoryIcon sx={{ mr: 1, fontSize: 22 }} />;
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#fafafa',
        py: 6,
        px: { xs: 1, sm: 2, md: 3 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: `'Noto Sans KR', sans-serif`,
      }}
    >
      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ width: '100%', maxWidth: '1200px' }}
      >
        {categories.map((category) => {
          const filteredPosts = getPostsByCategory(category.category);

          return (
            <Grid
              key={category.category}
              item
              xs={12}
              sm={10}     
              md={8}
            >
              <Paper
                elevation={4}
                sx={{
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  height: 330,
                  overflow: 'hidden',
                  bgcolor: '#fff',
                  transition: 'box-shadow 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                  },
                }}
              >
                {/* 상단 바 */}
                <Box
                  sx={{
                    backgroundColor: '#1976d2',
                    color: '#fff',
                    px: 3,
                    py: 1.25,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: '700', display: 'flex', alignItems: 'center' }}
                  >
                    {getCategoryIcon(category.category)}
                    {category.categoryName}
                  </Typography>
                  <IconButton
                    size="small"
                    sx={{
                      color: '#e3f2fd',
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.35)',
                      },
                      boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => {
                      const navVal = categoryToNavValue[category.category];
                      if (setNavValue) setNavValue(navVal);
                      navigate(`/board/${category.category}`);
                    }}
                    aria-label={`카테고리 ${category.categoryName} 게시판으로 이동`}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>

                {/* 게시물 테이블 */}
                <Box sx={{ px: 3, pt: 2, flexGrow: 1, overflow: 'hidden' }}>
                  {filteredPosts.length === 0 ? (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1, fontStyle: 'italic' }}
                    >
                      게시물이 없습니다.
                    </Typography>
                  ) : (
                    <Table
                      size="small"
                      sx={{
                        tableLayout: 'fixed',
                        borderCollapse: 'separate',
                        borderSpacing: '0 10px',
                      }}
                    >
                      <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                          <TableCell
                            sx={{ fontWeight: '700', width: '60%', color: '#333', fontSize: '0.72rem' }}
                          >
                            제목
                          </TableCell>
                          <TableCell
                            sx={{
                              fontWeight: '700',
                              width: '20%',
                              color: '#333',
                              textAlign: 'center',
                              fontSize: '0.72rem',
                            }}
                          >
                            작성자
                          </TableCell>
                          <TableCell
                            sx={{
                              fontWeight: '700',
                              width: '20%',
                              color: '#333',
                              textAlign: 'center',
                              fontSize: '0.72rem',
                            }}
                          >
                            작성일
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredPosts.map((post) => (
                          <TableRow
                            key={post.id}
                            hover
                            sx={{
                              cursor: 'pointer',
                              backgroundColor: '#fafafa',
                              borderRadius: 2,
                              '&:hover': {
                                backgroundColor: '#e3f2fd',
                              },
                            }}
                            onClick={() => {
                              const navVal = categoryToNavValue[post.categories];
                              if (setNavValue && navVal !== undefined) {
                                setNavValue(navVal);
                              }
                              navigate(`/detailpage/${post.id}`);
                            }}
                          >
                            <TableCell
                              align="left"
                              sx={{
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                color: '#212121',
                                fontWeight: 500,
                                fontSize: '0.70rem',
                                textAlign: 'left',
                              }}
                            >
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <ArticleIcon sx={{ fontSize: 16, color: '#1976d2' }} />
                                {post.title}
                              </Box>
                            </TableCell>

                            <TableCell
                              align="center"
                              sx={{
                                color: '#555',
                                fontSize: '0.70rem',
                                fontWeight: 400,
                              }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 0.5,
                                }}
                              >
                                <PersonIcon sx={{ fontSize: 14, color: '#616161' }} />
                                {post.author}
                              </Box>
                            </TableCell>

                            <TableCell
                              align="center"
                              sx={{
                                color: '#555',
                                fontSize: '0.70rem',
                                fontWeight: 400,
                              }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: 0.5,
                                }}
                              >
                                {post.createdAt}
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default MainBoard;