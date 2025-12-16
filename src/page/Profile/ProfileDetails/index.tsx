import React, { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";

//style.css
import "./style.css";
import "../global.css";

import { IconButton, Loading } from "../Components";
import mockAvatar from "../../../assets/images/mascot.png";

// Icons
import FlipCameraIosIcon from "@mui/icons-material/FlipCameraIos";
import { Button, Col, Form, Input, InputRef, Radio, Row, Select } from "antd";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import EditIcon from "@mui/icons-material/Edit";
import CalendarOutlined from "@ant-design/icons";
import { DatePicker } from "antd";

// Mock data
import { mockDepartments, currentUserData } from "../data/mockData";
import dateConverter from "../hooks/dateConverter";

const ProfileDetails: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enableSubmit, setEnableSubmit] = useState(false);
  const [positions, setPositions] = useState<string[] | null>(null);
  const [imageSrc, setImageSrc] = useState<string>(mockAvatar);

  const inputRef = useRef<InputRef>(null);
  const imagePickerRef = useRef<HTMLInputElement>(null);
  const [form] = Form.useForm();
  const [initialUserData, setInitialUserData] = useState<any>({});
  const [initialImage, setInitialImage] = useState<string>("");

  // image picker
  const onImagePickerClick = () => {
    imagePickerRef.current?.click();
  };
  const handleImagePicker = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEnableSubmit(false);
  };

  // Update positions when department changes
  const updatePositions = (departmentId: number) => {
    //reset selected position
    form.setFieldValue("positionId", null);

    //update positions list
    const department = mockDepartments.find((dept) => dept.id === departmentId);
    if (department) {
      setPositions(department.roles.map((role) => role.name));
    }
  };

  const handleSave = async () => {
    setLoading(true);

    try {
      const values = await form.validateFields();
      console.log("All values are valid:", values);

      setIsEditing(false);
      setEnableSubmit(false);
      setInitialImage(imageSrc);
      setInitialUserData(values);

      setTimeout(() => setLoading(false), 0);
    } catch (errorInfo) {
      console.log("Validation failed:", errorInfo);
    }
    setTimeout(() => {
      setLoading(false);
    }, 0);
  };

  const handleCancel = () => {
    setEnableSubmit(false);
    setLoading(true);
    //reset data
    form.setFieldsValue({ ...initialUserData });
    setImageSrc(initialImage);

    //clear all errors
    const fields = form.getFieldsValue();
    form.setFields(Object.keys(fields).map((name) => ({ name, errors: [] })));

    // disable loading
    setIsEditing(false);

    setTimeout(() => {
      setLoading(false);
    }, 0);
    console.log("Cancel editing");
  };

  const handleDepartmentChange = (value: number) => {
    form.setFieldsValue({
      ...form,
      departmentId: value,
      positionId: null,
    });
  };

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      //Fetch user data here

      const initialData = {
        ...currentUserData,
        dateOfBirth: currentUserData.dateOfBirth
          ? dayjs(currentUserData.dateOfBirth)
          : null,
      };

      form.setFieldsValue(initialData);

      // save initial data for cancel action
      setInitialUserData(initialData);
      setInitialImage(imageSrc);

      // After data is loaded
      setLoading(false);
    }, 1000);
  }, [form]);

  useEffect(() => {
    if (imageSrc == initialImage) return;
    if (imageSrc) setEnableSubmit(true);
  }, [imageSrc]);

  return (
    <div className="page">
      {loading && <Loading />}
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <div className="header-wrapper">
            <div className="header-left">
              <h2 className="page-title">Chi tiết Tài khoản</h2>
            </div>

            {/* actions */}
            <div className="header-right actions-section">
              {!isEditing ? (
                <Button
                  icon={<EditIcon />}
                  onClick={handleEdit}
                  type="primary"
                  className="custom-btn btn"
                  loading={false}>
                  Cập nhật thông tin
                </Button>
              ) : (
                <Row gutter={[0, 16]}>
                  <Col sm={24} md={12}>
                    <Button
                      className="cancel-btn btn"
                      color="danger"
                      icon={<CloseIcon />}
                      onClick={handleCancel}>
                      Hủy
                    </Button>
                  </Col>
                  <Col sm={24} md={12}>
                    <Button
                      icon={<DoneIcon />}
                      type="primary"
                      className={`${
                        enableSubmit ? "done-btn" : "btn-disabled"
                      }`}
                      style={{
                        backgroundColor: "#1890ff",
                        color: "white",
                        border: "1px solid #1890ff",
                        opacity: 1,
                        cursor: "pointer",
                      }}
                      onClick={handleSave}
                      loading={loading}
                      disabled={!enableSubmit}>
                      Lưu thay đổi
                    </Button>
                  </Col>
                </Row>
              )}
            </div>
          </div>
        </div>
        <div>
          {/* Profile Details Content */}
          <div className="page-content column-layout">
            {/* Avatar Image */}
            <div className="avatar left">
              <img src={imageSrc} alt="User Avatar" className="avatar-image" />

              {isEditing && (
                <div className="change-button">
                  <IconButton
                    Icon={<FlipCameraIosIcon />}
                    isRound={true}
                    variant="primary"
                    onClick={onImagePickerClick}
                  />
                  <input
                    type="file"
                    accept=".jpg,.png"
                    ref={imagePickerRef}
                    style={{
                      display: "none",
                    }}
                    onChange={handleImagePicker}
                  />
                </div>
              )}
            </div>

            {/* User Information */}
            <div className="right">
              {/* User Information Content */}
              <div className="info-content">
                <Form
                  form={form}
                  className="info-form"
                  layout="vertical"
                  disabled={!isEditing}
                  onValuesChange={(changedValues, allValues) => {
                    // if data was changed, enable the submit button
                    setEnableSubmit(true);
                  }}>
                  <Row gutter={[16, 4]}>
                    <Col span={12} xs={24} sm={24} md={6}>
                      <Form.Item
                        label="Mã ID"
                        name="uid"
                        rules={[
                          { required: true, message: "Vui lòng nhập số ID" },
                        ]}>
                        <Input
                          ref={inputRef}
                          className="info-item"
                          required={true}
                          placeholder="Số ID"
                          onChange={() => {}}
                          disabled={true}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12} xs={24} sm={24} md={12}>
                      <Form.Item
                        label="Họ và Tên"
                        name="fullName"
                        rules={[
                          {
                            required: true,
                            message: "Vui lòng nhập Họ và Tên",
                          },
                        ]}>
                        <Input
                          className="info-item"
                          required={true}
                          placeholder="Họ và Tên"
                          onChange={() => {}}
                        />
                      </Form.Item>
                    </Col>

                    <Col span={12} xs={24} sm={24} md={6}>
                      <Form.Item
                        label="Giới tính"
                        name="gender"
                        required={true}>
                        <Radio.Group
                          options={[
                            { value: 0, label: "Nam" },
                            { value: 1, label: "Nữ" },
                          ]}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={[16, 4]}>
                    <Col span={12} xs={24} sm={24} md={6}>
                      <Form.Item
                        label="Ngày sinh"
                        name="dateOfBirth"
                        rules={[
                          {
                            required: true,
                            message: "Vui lòng nhập ngày sinh",
                          },
                        ]}>
                        <DatePicker
                          style={{ width: "100%" }}
                          placeholder="Chọn ngày"
                          suffixIcon={<CalendarOutlined />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12} xs={24} sm={24} md={24 - 6}>
                      <Form.Item
                        label="Địa chỉ"
                        name="address"
                        rules={[
                          {
                            required: true,
                            message: "Vui lòng nhập địa chỉ",
                          },
                        ]}>
                        <Input
                          className="info-item"
                          required={true}
                          placeholder="Địa chỉ"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={[16, 4]}>
                    <Col span={12} xs={24} sm={24} md={12}>
                      <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                          { required: true, message: "Vui lòng nhập email" },
                          { type: "email", message: "Email không hợp lệ" },
                        ]}>
                        <Input
                          className="info-item"
                          required={true}
                          placeholder="Email"
                          type="email"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12} xs={24} sm={24} md={12}>
                      <Form.Item
                        label="Số điện thoại"
                        name="phone"
                        rules={[
                          {
                            validator: (_, value) => {
                              if (!value) return Promise.resolve();

                              const phoneRegex = /^(0|\+?84)(3|5|7|8|9)\d{8}$/;

                              if (phoneRegex.test(value)) {
                                return Promise.resolve();
                              }
                              return Promise.reject(
                                "Số điện thoại không hợp lệ"
                              );
                            },
                          },
                        ]}>
                        <Input
                          className="info-item"
                          required={true}
                          placeholder="Số điện thoại"
                          type="phone"
                          onChange={() => {}}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={[16, 4]}>
                    <Col span={12} xs={24} sm={24} md={12}>
                      <Form.Item label="Bộ phận" name="departmentId" required>
                        <Select
                          className="info-item"
                          placeholder="Bộ phận"
                          onChange={handleDepartmentChange}>
                          {mockDepartments.map((dept) => (
                            <Select.Option key={dept.id} value={dept.id}>
                              {dept.department}
                            </Select.Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={12} xs={24} sm={24} md={12}>
                      <Form.Item
                        label="Chức vụ"
                        name="positionId"
                        required
                        rules={[
                          {
                            required: true,
                            message: "Vui lòng cập nhật Chức vụ",
                          },
                        ]}>
                        <Select
                          className="info-item"
                          placeholder="Chức vụ"
                          onChange={(value) => {
                            console.log("Position changed:", value);
                          }}>
                          {form.getFieldValue("departmentId") &&
                            mockDepartments
                              .find(
                                (dept) =>
                                  dept.id === form.getFieldValue("departmentId")
                              )
                              ?.roles.map((role) => (
                                <Select.Option key={role.id} value={role.id}>
                                  {role.name}
                                </Select.Option>
                              ))}
                        </Select>
                      </Form.Item>
                    </Col>
                  </Row>
                </Form>
              </div>
            </div>
          </div>

          {/* User description */}
          <span className="user-desc">
            Ngày bắt đầu làm việc:{" "}
            {dateConverter(form.getFieldValue("joiningDate"))}
          </span>
        </div>
      </div>
    </div>
  );
};
export default ProfileDetails;
