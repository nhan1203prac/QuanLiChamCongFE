import React, { useState } from "react";
import {
    Card,
    Row,
    Col,
    Input,
    Tree,
    Form,
    Select,
    Switch,
    Button,
    Typography,
    TreeSelect
} from "antd";
import { CarryOutOutlined, CheckOutlined, FormOutlined } from '@ant-design/icons';
import type { TreeDataNode } from 'antd';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const treeData: TreeDataNode[] = [
    {
        title: 'Niên giám',
        key: '0-0',
        icon: <CarryOutOutlined />,
        children: [
            {
                title: 'parent 1-0',
                key: '0-0-0',
                icon: <CarryOutOutlined />,
                children: [
                    { title: 'leaf', key: '0-0-0-0', icon: <CarryOutOutlined /> },
                    {
                        title: (
                            <>
                                <div>multiple line title</div>
                                <div>multiple line title</div>
                            </>
                        ),
                        key: '0-0-0-1',
                        icon: <CarryOutOutlined />,
                    },
                    { title: 'leaf', key: '0-0-0-2', icon: <CarryOutOutlined /> },
                ],
            },
            {
                title: 'parent 1-1',
                key: '0-0-1',
                icon: <CarryOutOutlined />,
                children: [{ title: 'leaf', key: '0-0-1-0', icon: <CarryOutOutlined /> }],
            },
            {
                title: 'parent 1-2',
                key: '0-0-2',
                icon: <CarryOutOutlined />,
                children: [
                    { title: 'leaf', key: '0-0-2-0', icon: <CarryOutOutlined /> },
                    {
                        title: 'leaf',
                        key: '0-0-2-1',
                        icon: <CarryOutOutlined />,
                        switcherIcon: <FormOutlined />,
                    },
                ],
            },
        ],
    },
    {
        title: 'Dashboard',
        key: '0-1',
        icon: <CarryOutOutlined />,
        children: [
            {
                title: 'parent 2-0',
                key: '0-1-0',
                icon: <CarryOutOutlined />,
                children: [
                    { title: 'leaf', key: '0-1-0-0', icon: <CarryOutOutlined /> },
                    { title: 'leaf', key: '0-1-0-1', icon: <CarryOutOutlined /> },
                ],
            },
        ],
    },
];

export default function QLCNPage() {
    const [form] = Form.useForm();

    const handleSearch = (value: string) => {
        console.log("Search value:", value);
    };

    const handleSubmit = (values: any) => {
        console.log("Submitted values:", values);
    };

    const [showLine, setShowLine] = useState<boolean>(true);
    const [showIcon, setShowIcon] = useState<boolean>(false);
    const [showLeafIcon, setShowLeafIcon] = useState<React.ReactNode>(true);

    const onSelect = (selectedKeys: React.Key[], info: any) => {
        console.log('selected', selectedKeys, info);
    };

    const handleLeafIconChange = (value: 'true' | 'false' | 'custom') => {
        if (value === 'custom') {
            return setShowLeafIcon(<CheckOutlined />);
        }

        if (value === 'true') {
            return setShowLeafIcon(true);
        }

        return setShowLeafIcon(false);
    };

    return (
        <div>
            <Title level={4} style={{ marginBottom: 24 }}>
                Quản lý Chức năng
            </Title>

            <Row gutter={24}>
                <Col xs={24} md={9} lg={8}>
                    <Card
                        title="Hệ thống"
                        size="small"
                        style={{ borderRadius: 8, marginBottom: 16 }}
                    >
                        <Select
                            placeholder="Chọn hệ thống..."
                            style={{ width: "100%" }}
                        >
                            <Option value="ht1">Hệ thống 1</Option>
                            <Option value="ht2">Hệ thống 2</Option>
                            <Option value="ht3">Hệ thống 3</Option>
                        </Select>
                    </Card>

                    <Card size="small" style={{ borderRadius: 8 }}>
                        <Tree
                            showLine={showLine ? { showLeafIcon } : false}
                            showIcon={showIcon}
                            defaultExpandedKeys={['0-0-0']}
                            onSelect={onSelect}
                            treeData={treeData}
                        />
                    </Card>
                </Col>

                <Col xs={24} md={15} lg={16}>
                    <Card size="small" style={{ borderRadius: 8 }}>
                        <Form
                            layout="vertical"
                            form={form}
                            onFinish={handleSubmit}
                            initialValues={{ status: true, public: false, isMenu: true }}
                        >

                            <Row gutter={24}>
                                <Col span={12}>
                                    <Form.Item
                                        label="Hệ thống"
                                        name="systemRight"
                                        rules={[{ required: true, message: "Vui lòng chọn hệ thống" }]}
                                    >
                                        <Select placeholder="Chọn hệ thống..." size="middle">
                                            <Option value="ht1">Hệ thống 1</Option>
                                            <Option value="ht2">Hệ thống 2</Option>
                                            <Option value="ht3">Hệ thống 3</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item label="Chức năng cha" name="parent">
                                        <Select placeholder="Chọn chức năng cha..." size="middle">
                                            <Option value="root">Root</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={24}>
                                <Col span={12}>
                                    <Form.Item label="Thứ tự hiển thị" name="order">
                                        <Input placeholder="Nhập thứ tự hiển thị..." type="number" />
                                    </Form.Item>

                                    <Form.Item
                                        label="Tên tiếng Việt"
                                        name="nameVi"
                                        rules={[{ required: true, message: "Vui lòng nhập tên tiếng Việt" }]}
                                    >
                                        <Input placeholder="Nhập tên tiếng Việt..." />
                                    </Form.Item>

                                    <Form.Item label="Loại" name="type">
                                        <Select placeholder="Chọn loại chức năng...">
                                            <Option value="function">Chức năng</Option>
                                            <Option value="menu">Menu</Option>
                                        </Select>
                                    </Form.Item>

                                    <Form.Item label="Trạng thái" name="status">
                                        <Select placeholder="Chọn trạng thái...">
                                            <Option value="active">Hoạt động</Option>
                                            <Option value="inactive">Không hoạt động</Option>
                                        </Select>
                                    </Form.Item>

                                    <Form.Item label="Đường dẫn Source" name="source">
                                        <Input placeholder="Nhập đường dẫn source..." />
                                    </Form.Item>

                                    <Form.Item label="Công khai" name="public" valuePropName="checked">
                                        <Switch />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label="Code"
                                        name="code"
                                        rules={[{ required: true, message: "Vui lòng nhập code" }]}
                                    >
                                        <Input placeholder="Nhập mã code..." />
                                    </Form.Item>

                                    <Form.Item label="Tên tiếng Anh" name="nameEn">
                                        <Input placeholder="Nhập tên tiếng Anh..." />
                                    </Form.Item>

                                    <Form.Item label="Tạo menu" name="isMenu">
                                        <Select placeholder="Chọn menu...">
                                            <Option value="yes">Có</Option>
                                            <Option value="no">Không</Option>
                                        </Select>
                                    </Form.Item>

                                    <Form.Item label="Đường dẫn" name="path">
                                        <Input placeholder="Nhập đường dẫn URL..." />
                                    </Form.Item>

                                    <Form.Item label="Icon" name="icon">
                                        <Input placeholder="Nhập tên icon..." />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item>
                                <div style={{ display: "flex", gap: 12 }}>
                                    <Button onClick={() => form.resetFields()}>Xóa thông tin</Button>
                                    <Button type="primary" htmlType="submit">Tạo mới</Button>
                                </div>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );

}
