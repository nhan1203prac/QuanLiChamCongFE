import { Form, Input } from "antd";
import "./style.css";

interface Props {
  form: any;
}

const PasswordValidation = ({ form }: Props) => {
  return (
    <div className="step-container">
      <Form form={form}>
        <Form.Item
          name={"oldPassword"}
          label="Mật khẩu hiện tại"
          rules={[
            {
              required: true,
              message: "Vui lòng nhập Mật khẩu hiện tại",
            },
            { min: 8, message: "Mật khẩu phải có ít nhất 08 ký tự!" },
            { max: 20, message: "Mật khẩu tối đa 20 ký tự!" },
          ]}>
          <Input.Password
            maxLength={20}
            placeholder="Mật khẩu hiện tại"
            className="input"
          />
        </Form.Item>
      </Form>
    </div>
  );
};

export default PasswordValidation;
