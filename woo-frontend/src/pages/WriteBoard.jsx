import React, { useState } from 'react';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Container,
  Box
} from '@mui/material';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ['bold', 'italic', 'underline'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image']
  ]
};

const formats = [
  'header', 'bold', 'italic', 'underline',
  'list', 'bullet',
  'link', 'image'
];

const WriteBoard = () => {
  const navigate = useNavigate();
  const { userInfo } = useSelector(state => state.user);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: userInfo.username
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleContentChange = value =>
    setFormData(prev => ({ ...prev, content: value }));

  const handleSubmit = async e => {
    e.preventDefault();
    await fetch(`${BACKEND_API_BASE_URL}/post/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    navigate('/board');
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          새 게시글 작성
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="제목"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
          <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
            내용
          </Typography>
          <Box sx={{ height: '400px', mb: 4 }}>
            <ReactQuill
                theme="snow"
                value={formData.content}
                onChange={handleContentChange}
                modules={modules}
                formats={formats}
                placeholder="내용을 입력하세요..."
                style={{ height: '100%' }}
            />
         </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            등록하기
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default WriteBoard;