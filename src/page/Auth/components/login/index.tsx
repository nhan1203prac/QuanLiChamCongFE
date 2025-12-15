import "./style.css";
import { Form, Input, Button, Checkbox, Spin } from "antd";
import { MailOutlined, LockOutlined, LoadingOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import { MESSAGES, ROUTES } from "../../../../contants/app.constants";
import CustomButton from "../../../../components/customButton";
import CustomInput from "../../../../components/customInput";
import bg from "../../../../assets/images/bg-loginComponent.jpg";

const LoginComponent = () => {
    const navigate = useNavigate();

    return (
        <div className="auth-login"
            style={{ backgroundImage: `url(${bg})` }}>
            <div className="auth-login-content">

                <h2 className="txt-title">Đăng Nhập</h2>
                {/* <p className="txt-subtitle">
                    Chào mừng bạn trở lại! Vui lòng đăng nhập để tiếp tục.
                </p> */}

                <Form
                    name="login"
                    layout="vertical"
                    autoComplete="off"
                    requiredMark={false}
                >
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            {
                                required: true,
                                message: MESSAGES.VALIDATION.EMAIL_REQUIRED,
                            },
                            {
                                type: "email",
                                message: MESSAGES.VALIDATION.EMAIL_INVALID,
                            },
                        ]}
                    >
                        <CustomInput
                            size="large"
                            prefix={<MailOutlined className="icon-input" />}
                            placeholder="you@example.com"
                            autoComplete="email"
                            autoCapitalize="none"
                            spellCheck={false}
                            inputMode="email"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[
                            {
                                required: true,
                                message: MESSAGES.VALIDATION.PASSWORD_REQUIRED,
                            },
                            {
                                min: 6,
                                message: MESSAGES.VALIDATION.PASSWORD_MIN_LENGTH,
                            },
                        ]}
                    >
                        <CustomInput
                            size="large"
                            prefix={<LockOutlined className="icon-input" />}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            type="password"
                        />
                    </Form.Item>

                    <div className="login-actions">
                        <Form.Item name="remember" valuePropName="checked" noStyle>
                            <Checkbox>Ghi nhớ đăng nhập</Checkbox>
                        </Form.Item>
                        <Link to={ROUTES.AUTH.FORGOT_PASSWORD} className="forgot-link">
                            Quên mật khẩu?
                        </Link>
                    </div>

                    <Form.Item>
                        <CustomButton
                            text="Đăng nhập"
                            htmlType="submit"
                            type="primary"
                            className="login-button"
                            icon={<ArrowRightOutlined />}
                        >
                        </CustomButton>
                    </Form.Item>

                </Form>
            </div>
            <div className="login-footer">©2025 - Sở hữu của SkyTech</div>
        </div>
    );
};

export default LoginComponent;
