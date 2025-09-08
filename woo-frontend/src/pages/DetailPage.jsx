import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Button,
  Divider,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const res = await fetch(`${BACKEND_API_BASE_URL}/post/findone/${id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        });
        if (!res.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');
        const data = await res.json();
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      const res = await fetch(`${BACKEND_API_BASE_URL}/post/delete/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });
      if (!res.ok) throw new Error('삭제 실패');
      navigate('/board');
    } catch {
      setDeleteError('삭제 중 오류가 발생했습니다.');
    } finally {
      setOpenDialog(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="60vh">
        <CircularProgress />
        <Typography variant="body1" sx={{ ml: 2 }}>로딩 중...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <Alert severity="error" variant="filled">{error}</Alert>
      </Box>
    );
  }

  if (!post) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <Typography variant="h6">게시글이 없습니다.</Typography>
      </Box>
    );
  }

  return (
    <>
      <Paper elevation={3} sx={{ p: 4, maxWidth: 800, margin: '40px auto' }}>
        <Typography variant="h4" gutterBottom>{post.title}</Typography>
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="subtitle1" color="text.secondary">작성자: {post.author}</Typography>
          <Typography variant="subtitle1" color="text.secondary">작성일: {post.createdAt}</Typography>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography
        variant="body1"
        sx={{
            minHeight: '200px',
            '& img': {
            maxWidth: '100%',
            height: 'auto',
            display: 'block',
            margin: '10px 0'
            }
        }}
        dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <Box mt={4} display="flex" justifyContent="flex-end" gap={2}>
          <Button variant="outlined" color="primary" onClick={() => navigate(`/board`)}>
            게시글로 가기
          </Button>
          <Button variant="outlined" color="primary" onClick={() => navigate(`/modifypage/${id}`)}>
            수정
          </Button>
          <Button variant="outlined" color="error" onClick={() => setOpenDialog(true)}>
            삭제
          </Button>
        </Box>
        {deleteError && (
          <Box mt={2}>
            <Alert severity="error">{deleteError}</Alert>
          </Box>
        )}
      </Paper>

      {/* 삭제 확인 다이얼로그 */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>삭제할까요?</DialogTitle>
        <DialogContent>
            <DialogContentText>
            정말 이 게시글을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
            </DialogContentText>
        </DialogContent>
        <DialogActions disableSpacing sx={{ justifyContent: 'space-between', gap: 1 }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
            <Button onClick={() => setOpenDialog(false)}>취소</Button>
            <Button color="error" onClick={handleDelete}>삭제</Button>
            </Box>
        </DialogActions>
        </Dialog>
    </>
  );
};

export default DetailPage;