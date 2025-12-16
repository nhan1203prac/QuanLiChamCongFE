import { Col, Form, Input, Row } from "antd";
import "./style.css";

interface Props {
  form: any;
}

const NewPassword = ({ form }: Props) => {
  return (
    <div className="step-container">
      <Form form={form}>
        <Form.Item
          name={"newPassword"}
          label="Mật khẩu mới"
          rules={[
            {
              required: true,
              message: "Vui lòng nhập Mật khẩu mới",
            },
            { min: 8, message: "Mật khẩu phải có ít nhất 08 ký tự!" },
            { max: 20, message: "Mật khẩu tối đa 20 ký tự!" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("oldPassword") === value)
                  return Promise.reject(
                    "Mật khẩu mới không được trùng với Mật khẩu cũ."
                  );
                else return Promise.resolve();
              },
            }),
          ]}>
          <Input.Password
            maxLength={20}
            placeholder="Mật khẩu hiện tại"
            className="input"
          />
        </Form.Item>
        <Form.Item
          name={"confirmPassword"}
          label="Xác nhận mật khẩu"
          rules={[
            {
              required: true,
              message: "Vui lòng nhập lại Mật khẩu",
            },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value)
                  return Promise.resolve();
                else return Promise.reject("Mật khẩu không trùng khớp");
              },
            }),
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

export default NewPassword;
