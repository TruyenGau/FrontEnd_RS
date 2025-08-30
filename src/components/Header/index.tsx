import { useCurrentApp } from "../../context/app.context";

const Index = () => {
    const { user } = useCurrentApp();  // Lấy thông tin user từ context

    return (
        <>

            <h1 className='mt-6'>
                #1 Free Online Movie Streaming Site In Vietnam </h1>
            <br />

            {user?.name ? (
                <h1><span className="mt-10 p-1 bg-amber-200">Xin chào: {user.name}</span></h1>  // Hiển thị tên người dùng nếu đã đăng nhập
            ) : (
                <span></span>  // Thông báo nếu chưa đăng nhập
            )}

        </>
    );
}

export default Index;
