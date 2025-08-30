import { Button, Divider, Form, type FormProps, Input, notification } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginApi } from "../util/api";
import { useCurrentApp } from "../../context/app.context";

type FieldType = {
    email: string;
    password: string;
};

const LoginPage = () => {
    const [isSubmit, setIsSubmit] = useState(false);
    const { setUser } = useCurrentApp();
    const navigate = useNavigate();

    const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
        setIsSubmit(true);
        const { email, password } = values;
        const res = await loginApi(email, password);
        setIsSubmit(false);
        if (res) {
            notification.success({
                message: 'Người dùng đăng nhập thành công',
                showProgress: true
            });
            localStorage.setItem('access_token', res.data.access_token);
            setUser(res.data.user);
            navigate('/');
            console.log("res", res);
        } else {
            notification.error({
                message: 'Có lỗi xảy ra',
                description: "Đăng nhập thất bại, vui lòng kiểm tra lại thông tin đăng nhập",
                duration: 5
            });
        }
        setIsSubmit(false);
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-200 p-6">
            <div className="bg-white p-10 rounded-3xl w-full max-w-md shadow-xl border-t-4 border-blue-600">
                <div className="text-center pb-6">
                    <h1 className="text-3xl font-semibold text-gray-800">Đăng nhập</h1>
                    <Divider className="border-t-2 border-gray-300 w-1/3 mx-auto" />
                </div>
                <Form
                    name="login"
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item<FieldType>
                        label=""
                        name="email"
                        rules={[{ required: true, message: 'Email không được để trống' }, { type: "email", message: 'Email không hợp lệ' }]}
                    >
                        <Input className="w-full py-3 px-4 border rounded-md text-lg" placeholder="Nhập email của bạn" />
                    </Form.Item>

                    <Form.Item<FieldType>
                        label=""
                        name="password"
                        rules={[{ required: true, message: 'Mật khẩu không được để trống' }]}
                    >
                        <Input.Password className="w-full py-3 px-4 border rounded-md text-lg" placeholder="Nhập mật khẩu của bạn" />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isSubmit}
                            className="w-full py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-md text-lg"
                        >
                            Đăng Nhập
                        </Button>
                    </Form.Item>
                </Form>

                <div className="text-center mt-6">
                    <Divider className="my-4" orientation="center">Hoặc</Divider>
                    <p className="text-gray-700">Bạn chưa có tài khoản?</p>
                    <Link to="/register" className="text-blue-600 font-semibold hover:underline">Đăng ký ngay</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
