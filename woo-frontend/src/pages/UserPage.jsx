
import { useNavigate } from "react-router-dom";
import { useSelector} from 'react-redux';


const BACKEND_API_BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const UserPage = () => {

    const navigate = useNavigate();

    const { userInfo, isAuthenticated } = useSelector((state) => state.user);
    
    

    return (
        <div>
            <h1>내 정보</h1>
            <p>아이디: {userInfo?.username}</p>
            <p>닉네임: {userInfo?.nickname}</p>
            <p>이메일: {userInfo?.email}</p>
            
        </div>
    );
}

export default UserPage;