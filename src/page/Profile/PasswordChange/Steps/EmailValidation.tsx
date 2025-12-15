import { Col, Form, Input, Row } from "antd";
import "./style.css";
import { useMaskEmail } from "../../hooks/useEmailMask";

interface Props {
  form: any;
}

const EmailValidation = ({ form }: Props) => {
  const email = "uvnb195@gmail.com";
  const { maskEmail } = useMaskEmail();
  return (
    <div className="step-container">
      <Form form={form}>
        <Form.Item
          name={"emailCode"}
          label={"Mã xác thực"}
          rules={[
            {
              required: true,
              message: "Vui lòng nhập Mã xác thực",
            },
            { min: 6, message: "Mã xác thực bao gồm 06 ký tự." },
            { max: 6, message: "Mã xác thực bao gồm 06 ký tự." },
          ]}>
          <Input.Password
            maxLength={20}
            placeholder="Mật khẩu hiện tại"
            className="input"
          />
        </Form.Item>
        <span
          style={{
            fontStyle: "italic",
            color: "grey",
          }}>
          Mã xác thực đã được gửi tới địa chỉ Email: {maskEmail(email)}
        </span>
      </Form>
    </div>
  );
};

export default EmailValidation;
