import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  TextField,
  Button,
  Stack,
  Typography,
  CircularProgress,
  Alert,
  useMediaQuery,
  useTheme
} from '@mui/material';

import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const ModifyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const res = await fetch(`${BACKEND_API_BASE_URL}/post/findone/${id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          }
        });

        if (!res.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');

        const data = await res.json();
        setTitle(data.title);
        setContent(data.content);
        setAuthor(data.author);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const accessToken = localStorage.getItem('accessToken');
      const res = await fetch(`${BACKEND_API_BASE_URL}/post/update/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, content, author })
      });

      if (!res.ok) throw new Error('수정 실패');

      navigate(`/detailpage/${id}`);
    } catch {
      setError('수정 처리 중 오류가 발생했습니다.');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
        <CircularProgress />
        <Typography variant="body1" sx={{ ml: 2 }}>
          로딩 중...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <Alert severity="error" variant="filled">
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        px: isMobile ? 2 : 4,
        py: isMobile ? 3 : 5,
        maxWidth: '100%',
        overflowX: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: isMobile ? 2 : 4,
          maxWidth: 800,
          width: '100%',
          mx: 'auto',
          boxSizing: 'border-box'
        }}
      >
        <Typography variant={isMobile ? 'h6' : 'h5'} gutterBottom fontWeight="bold">
          게시글 수정
        </Typography>

        <form onSubmit={handleUpdate}>
          <Stack spacing={2}>
            <TextField
              label="제목"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
              required
            />

            {/* 에디터 영역 */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                내용
              </Typography>

              <Box
                sx={{
                  borderRadius: 1,
                  overflow: 'hidden',
                  '& .ql-editor': {
                    minHeight: '250px'
                  }
                }}
              >
                <ReactQuill
                  theme="snow"
                  value={content}
                  onChange={setContent}
                  modules={{
                    toolbar: [
                      [{ header: [1, 2, false] }],
                      ['bold', 'italic', 'underline'],
                      [{ list: 'ordered' }, { list: 'bullet' }],
                      ['link', 'image']
                    ]
                  }}
                  formats={[
                    'header', 'bold', 'italic', 'underline',
                    'list', 'bullet', 'link', 'image'
                  ]}
                  style={{
                    width: '100%'
                  }}
                />
              </Box>
            </Box>

            {/* 오류 메시지 */}
            {error && (
              <Alert severity="error">{error}</Alert>
            )}

            {/* 버튼 영역 */}
            <Box
              display="flex"
              flexDirection={isMobile ? 'column' : 'row'}
              justifyContent="flex-end"
              gap={2}
              mt={4}
            >
              <Button
                variant="outlined"
                onClick={() => navigate(-1)}
                fullWidth={isMobile}
              >
                취소
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth={isMobile}
              >
                수정하기
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default ModifyPage;