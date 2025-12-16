import { Outlet } from "react-router-dom";
import "./style.css";
const AuthPage = () => {
    return (
        <div className="auth-layout">
            <div className="decor-blobs" aria-hidden="true">
                <div className="blob-img b1" />
                <div className="blob-img b2" />
                <div className="blob-img b3" />
                <div className="blob-img b4" />
                <div className="blob-img b5" />
                <div className="blob-img b6" />
            </div>
            <div className="auth-content">
                <div className="auth-content-left">
                    <div className="auth-content-left-content">
                        <h1 className="txt-title">FTech</h1>
                        <p className="txt-desc">
                            Chào mừng bạn đến với <span className="brand">FTech</span> - Giải pháp CRM & ERM tốt nhất Việt Nam
                        </p>
                    </div>
                </div>
                <div className="auth-content-right">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
