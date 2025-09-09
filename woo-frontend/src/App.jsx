import { Routes, Route, useLocation } from "react-router-dom";
import JoinPage from "./pages/JoinPage";
import './App.css';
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
import MainBoard from "./pages/MainBoard";
import { useState } from "react";

function App() {
  const location = useLocation();
  const hideHeaderPaths = ["/login", "/join"];

  // 👇 navValue 상태 끌어올림
  const [navValue, setNavValue] = useState(null);

  return (
    <Provider store={store}>
      {!hideHeaderPaths.includes(location.pathname) && (
        <Header navValue={navValue} setNavValue={setNavValue} />
      )}

      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/user" element={<UserPage />} />
          <Route path="/main" element={<MainBoard setNavValue={setNavValue}/>} />
          <Route
            path="/board/:category"
            element={<BoardPage setNavValue={setNavValue} />}
          />
          <Route path="/writeboard/:category" element={<WriteBoard setNavValue={setNavValue}/>} />
          <Route path="/detailpage/:id" element={<DetailPage />} />
          <Route path="/modifypage/:id" element={<ModifyPage />} />
        </Route>
      </Routes>
    </Provider>
  );
}

export default App;