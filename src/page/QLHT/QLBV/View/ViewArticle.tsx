import React from "react";
import { Alert } from "antd";
import { mockArticles, mockArticleDetails } from "../data/mockData";
import ActionButton from "../../../../components/Button";
import "./viewArticle.css";

export default function ViewArticle() {

    const article = mockArticles[0];
    const details = mockArticleDetails[0];

    return (
        <div className="view-article-page">
            <div className="view-header">
                <h1>{article.title}</h1>
                <div className="view-actions">
                    <ActionButton 
                        label="Từ chối" 
                        variant="secondary"
                    />
                    <ActionButton 
                        label="Duyệt" 
                        variant="primary"
                    />
                </div>
            </div>

            <Alert
                message="Bài viết đang chờ duyệt"
                description="Vui lòng kiểm tra nội dung trước khi phê duyệt."
                type="warning"
                showIcon
                icon={<span>⚠️</span>}
                className="view-alert"
            />

            <div className="view-container">
                {/* Left Column */}
                <div className="view-left">
                    <div className="view-section">
                        <h3>Thông tin chung</h3>
                        <div className="info-grid">
                            <div className="info-item">
                                <label>Tiêu đề</label>
                                <p>{article.title}</p>
                            </div>
                            <div className="info-item">
                                <label>Tác giả</label>
                                <p>{article.author}</p>
                            </div>
                            <div className="info-item">
                                <label>Phòng ban</label>
                                <p>{article.department}</p>
                            </div>
                            <div className="info-item">
                                <label>Người duyệt</label>
                                <p>{details.reviewer}</p>
                            </div>
                            <div className="info-item">
                                <label>Ngày tạo</label>
                                <p>{article.publishDate} {details.createdTime}</p>
                            </div>
                            <div className="info-item">
                                <label>Cập nhật lần cuối</label>
                                <p>{details.updatedDate} {details.updatedTime}</p>
                            </div>
                        </div>
                    </div>

                    <div className="view-section">
                        <h3>Nội dung bài viết</h3>
                        <div className="article-content">
                            <h4>{details.contentTitle}</h4>
                            <p>{details.contentBody}</p>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="view-right">
                    <div className="view-section">
                        <h3>Lịch sử thay đổi</h3>
                        <div className="history-list">
                            {details.history.map((item: any, index: number) => (
                                <div key={index} className="history-item">
                                    <span className="history-icon">{item.icon}</span>
                                    <div className="history-content">
                                        <p className="history-text">{item.text}</p>
                                        <p className="history-time">{item.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="view-section">
                        <h3>Tài liệu đính kèm</h3>
                        <div className="files-list">
                            {details.attachments.map((file: any, index: number) => (
                                <div key={index} className="file-item">
                                    <span className="file-icon">{file.icon}</span>
                                    <div className="file-info">
                                        <p className="file-name">{file.name}</p>
                                        <p className="file-size">{file.size}</p>
                                    </div>
                                    <button className="file-download" onClick={() => console.log("Download:", file.name)}>⬇️</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
