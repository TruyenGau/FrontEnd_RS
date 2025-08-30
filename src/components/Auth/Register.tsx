import { Button, Divider, Form, Input, notification, type FormProps } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerApi } from "../util/api";

type FieldType = {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
};

const RegisterPage = () => {
    const [isSubmit, setIsSubmit] = useState(false);
    const navigate = useNavigate();

    const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
        setIsSubmit(true);
        const { name, email, password, confirmPassword } = values;
        const res = await registerApi(name, email, password, confirmPassword);
        if (res) {
            // Success
            notification.success({
                message: "Đăng ký thành công",
            });
            navigate('/login');
        } else {
            notification.error({
                message: "Đăng ký thất bại",
            });
            console.error("lỗi Register");
        }
        setIsSubmit(false);
        console.log("res");
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-200 p-6">
            <div className="bg-white p-10 rounded-3xl w-full max-w-md shadow-xl border-t-4 border-blue-600">
                <div className="text-center pb-6">
                    <h1 className="text-3xl font-semibold text-gray-800">Đăng ký tài khoản</h1>
                    <Divider className="border-t-2 border-gray-300 w-1/3 mx-auto" />
                </div>
                <Form
                    name="register"
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item<FieldType>
                        label=""
                        name="name"
                        rules={[{
                            required: true, message: 'Họ và tên không đầy đủ'
                        }]}>
                        <Input className="w-full py-3 px-4 border rounded-md text-lg" placeholder="Nhập họ và tên của bạn" />
                    </Form.Item>

                    <Form.Item<FieldType>
                        label=""
                        name="email"
                        rules={[{ required: true, message: 'Email không được để trống' },
                        { type: "email", message: 'Email không hợp lệ' }
                        ]}>
                        <Input className="w-full py-3 px-4 border rounded-md text-lg" placeholder="Nhập email của bạn" />
                    </Form.Item>

                    <Form.Item<FieldType>
                        label=""
                        name="password"
                        rules={[{ required: true, message: 'Mật khẩu không được để trống' }]}>
                        <Input.Password className="w-full py-3 px-4 border rounded-md text-lg" placeholder="Nhập mật khẩu của bạn" />
                    </Form.Item>

                    <Form.Item<FieldType>
                        label=""
                        name="confirmPassword"
                        rules={[{ required: true, message: 'Mật khẩu không được để trống' }]}>
                        <Input.Password className="w-full py-3 px-4 border rounded-md text-lg" placeholder="Nhập lại mật khẩu của bạn" />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={isSubmit}
                            className="w-full py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-md text-lg"
                        >
                            Đăng ký
                        </Button>
                    </Form.Item>
                </Form>

                <div className="text-center mt-6">
                    <Divider className="my-4" orientation="center">Hoặc</Divider>
                    <p className="text-gray-700">Bạn đã có tài khoản?</p>
                    <Link to="/login" className="text-blue-600 font-semibold hover:underline">Đăng nhập</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
