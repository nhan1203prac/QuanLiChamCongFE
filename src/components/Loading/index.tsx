import React from 'react';
import { Spin } from 'antd';
import './style.css';

const Loading: React.FC = () => {
    return (
        <div className="system-loading">
            <Spin size="large" tip="Loading system..." />
        </div>
    );
};

export default Loading;
