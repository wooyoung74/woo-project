import React, { useEffect, useState } from 'react';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Container,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  useMediaQuery,
  useTheme,
  Grid
} from '@mui/material';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';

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

const WriteBoard = ({ setNavValue }) => {

  const { category } = useParams();

  const navigate = useNavigate();
  const { userInfo } = useSelector(state => state.user);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: userInfo.username,
    categories: ''
  });

  const [categories, setCategories] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [categoryError, setCategoryError] = useState(false);
  let categoriCode = "";

  //카테고리 값을 navValue로 매핑
  const categoryToNavValue = {
    c1: 0,
    c2: 1,
    c3: 2,
    c4: 3,
  };

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BACKEND_API_BASE_URL}/post/categori`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
        });
        if (!response.ok) throw new Error('카테고리 로딩 실패');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('카테고리 불러오기 오류:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryChange = (e) => {
    categoriCode = e.target.value;
    setFormData(prev => ({ ...prev, categories: e.target.value }));
    setCategoryError(false);
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleContentChange = value => setFormData(prev => ({ ...prev, content: value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.categories) {
      setCategoryError(true);
      return;
    }

    try {
      const response = await fetch(`${BACKEND_API_BASE_URL}/post/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const message = errorData.message || '저장에 실패했습니다.';
        setErrorMessage(message);
        return;
      }
      const navVal = categoryToNavValue[formData.categories];
      if (setNavValue && navVal !== undefined) {
        setNavValue(navVal);
      }
      navigate("/board/" + formData.categories);
    } catch (error) {
      setErrorMessage('서버와 통신 중 오류가 발생했습니다.');
    }
  };

  const handleCancel = () => {
    const navVal = categoryToNavValue[category];
    if (setNavValue && navVal !== undefined) {
      setNavValue(navVal);
    }
    navigate(-1);
  };

  return (
    <Container maxWidth="md" sx={{ mb: 6, px: isMobile ? 2 : 0 }}>
      <Paper elevation={3} sx={{ p: isMobile ? 2 : 4, mt: 4 }}>
        <Box sx={{ mb: 2 }}>
          <Typography variant={isMobile ? "h6" : "h5"} fontWeight="bold">
            새 게시글 작성
          </Typography>
        </Box>

        <Grid container spacing={isMobile ? 2 : 4} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              sx={{ width: '100%', maxWidth: 360 }}
              label="제목"
              name="title"
              value={formData.title}
              onChange={handleChange}
              size={isMobile ? "small" : "medium"}
            />
          </Grid>

          <Grid item xs={12} sm={6} sx={{
            width: '100%',
            maxWidth: 360,
            mx: 0,
          }}>
            <FormControl
              fullWidth
              size={isMobile ? "small" : "medium"}
              error={categoryError}
              sx={{ height: isMobile ? 40 : 56 }}
            >
              <InputLabel id="category-select-label">카테고리</InputLabel>
              <Select
                labelId="category-select-label"
                id="category-select"
                value={formData.categories}
                label="카테고리"
                onChange={handleCategoryChange}
                sx={{
                  height: isMobile ? 40 : 56,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {categories.map(cat => (
                  <MenuItem key={cat.category} value={cat.category}>
                    {cat.categoryName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {categoryError && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            카테고리를 선택해주세요.
          </Alert>
        )}

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage}
          </Alert>
        )}

        <Box sx={{ height: isMobile ? '250px' : '400px', mb: 10 }}>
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

        <Box sx={{ display: 'flex', justifyContent: 'flex-start', gap: 2 }}>
          <Button
            variant="outlined"
            size={isMobile ? "medium" : "large"}
            onClick={handleCancel}
          >
            취소
          </Button>

          <Button
            type="submit"
            variant="contained"
            size={isMobile ? "medium" : "large"}
            onClick={handleSubmit}
          >
            등록하기
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default WriteBoard;