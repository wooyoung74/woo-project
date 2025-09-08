import { Routes, Route, useLocation  } from "react-router-dom";
import JoinPage from "./pages/JoinPage";
import './App.css'
import LoginPage from "./pages/LoginPage";
import UserPage from "./pages/UserPage";
import { Provider } from 'react-redux';
import { store } from "./store/store";
import Header from "./components/Header";
import BoardPage from "./pages/BoardPage";
import WriteBoard from "./pages/WriteBoard";
import DetailPage from "./pages/DetailPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ModifyPage from "./pages/ModifyPage";


function App() {
  const location = useLocation();
  const hideHeaderPaths = ["/login", "/join"];

  return (
    <Provider store={store}>
      {!hideHeaderPaths.includes(location.pathname) && <Header />}

      {/* 전체 Routes를 ProtectedRoute로 감쌈 */}
      <Routes>
        <Route element={<ProtectedRoute />}>
          {/* 공개 라우트 */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/join" element={<JoinPage />} />

          {/* 보호된 라우트 */}
          <Route path="/user" element={<UserPage />} />
          <Route path="/board" element={<BoardPage />} />
          <Route path="/writeboard" element={<WriteBoard />} />
          <Route path="/detailpage/:id" element={<DetailPage />} />
          <Route path="/modifypage/:id" element={<ModifyPage />} />
   
        </Route>
      </Routes>
    </Provider>
  );
}

export default App;
