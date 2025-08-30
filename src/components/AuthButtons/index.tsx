import { Link, useNavigate } from "react-router-dom";
import { useCurrentApp } from "../../context/app.context";

const Index = () => {
    const { user, setUser } = useCurrentApp();  // Lấy thông tin user từ context
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        setUser(null);

    };

    return (
        <div className='flex justify-center md:justify-end'>
            {user?.name ? (
                <button className='btn' onClick={handleLogout}>Logout</button>
            ) : (
                <button className='btn mr-2'>
                    <Link to="/login">Login</Link>
                </button>
            )}
        </div>
    );
};

export default Index;
