import './style.css'
import { Button } from 'antd';
import { ArrowRightOutlined, SearchOutlined } from '@ant-design/icons';
import { CustomButtonProps } from '../../types';

export default function CustomButton({
  loading = false,
  text,
  htmlType = "submit",
  icon,
  className = "custom-btn"
}: CustomButtonProps) {
  return (
    <Button
      type="primary"
      htmlType={htmlType}
      size="large"
      block
      loading={loading}
      disabled={loading}
      className={className}
      icon
    >
      {text} {icon}
    </Button>
  );
}
