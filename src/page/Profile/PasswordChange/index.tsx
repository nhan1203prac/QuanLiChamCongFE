import "antd/dist/reset.css"; // AntD v5
// Global style.css
import { useEffect, useState } from "react";
import "../global.css";
import "./style.css";
import { Loading } from "../Components";
import { Button, Steps, Grid, Form, message, notification, Result } from "antd";
import PasswordValidation from "./Steps/PasswordValidation";
import { useForm } from "antd/es/form/Form";
import NewPassword from "./Steps/NewPassword";
import EmailValidation from "./Steps/EmailValidation";
import { CheckCircleFilled } from "@ant-design/icons";

const PasswordChange: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const [curr, setCurr] = useState(0);
  const [form] = useForm();

  const screens = Grid.useBreakpoint();

  const steps = [
    {
      title: "Nhập Mật khẩu hiện tại",
      content: <PasswordValidation form={form} />,
    },
    {
      title: "Thay đổi Mật khẩu mới",
      content: <NewPassword form={form} />,
    },
    {
      title: "Xác minh bằng Email",
      content: <EmailValidation form={form} />,
    },
  ];

  const startCountdown = () => {
    let timeLeft = 3;
    setCountdown(timeLeft);

    const timer = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);

      if (timeLeft === 0) {
        clearInterval(timer);
        window.location.href = "/profile";
      }
    }, 1000);
  };

  const next = async () => {
    try {
      await form.validateFields();
      setCurr(curr + 1);
    } catch (error) {
      console.log("Lỗi xác minh.");
    }
  };

  const prev = () => {
    if (curr == 0) return;
    setCurr(curr - 1);
  };

  useEffect(() => {
    if (curr === steps.length) {
      let timeLeft = 3;
      setCountdown(timeLeft);

      const timer = setInterval(() => {
        timeLeft -= 1;
        setCountdown(timeLeft);

        if (timeLeft === 0) {
          clearInterval(timer);
          window.location.href = "/profile";
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [curr]);

  return (
    <div className="page">
      {loading && <Loading />}

      <div className="container">
        <div className="page-header">
          <h2 className="page-title">Thay đổi Mật khẩu</h2>
        </div>

        <div className="page-content">
          <div className="steps-container">
            <Steps
              current={curr}
              direction={screens.md ? "horizontal" : "vertical"}>
              {steps.map((item) => (
                <Steps.Step key={item.title} title={item.title} />
              ))}
            </Steps>

            <div style={{ marginTop: 24 }}>
              {curr > 0 && (
                <Button style={{ marginRight: 8 }} onClick={prev}>
                  Quay lại
                </Button>
              )}
              <Button type="primary" onClick={next}>
                {curr == steps.length - 1 ? "Hoàn tất" : "Tiếp tục"}
              </Button>
            </div>
          </div>

          {curr === steps.length ? (
            <Result
              icon={
                <CheckCircleFilled style={{ fontSize: 70, color: "#1e40af" }} />
              }
              status="success"
              title="Đổi mật khẩu thành công!"
              subTitle="Mật khẩu của bạn đã được cập nhật."
              extra={[
                <Button
                  type="primary"
                  key="home"
                  onClick={() => console.log("go home")}>
                  Quay lại ({countdown}s)
                </Button>,
              ]}
            />
          ) : (
            <>
              <div style={{ marginTop: 20 }}>{steps[curr].content}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
export default PasswordChange;
