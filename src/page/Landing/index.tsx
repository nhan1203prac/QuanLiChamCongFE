import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { FaRocket, FaShieldAlt, FaChartLine, FaUserFriends, FaCloud, FaCogs, FaCheckCircle } from 'react-icons/fa';
import './Landing.css';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const heroRef = useRef<HTMLDivElement>(null);
    const dashboardRef = useRef<HTMLDivElement>(null);
    const featuresRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Hero Content Animation
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // 1. Title & Text Stagger
        tl.fromTo(".hero-title",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2 }
        )
            .fromTo(".hero-badge",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                "-=1"
            )
            .fromTo(".hero-subtitle",
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                "-=0.8"
            )
            .fromTo(".cta-group button",
                { y: 20, opacity: 0, scale: 0.9 },
                { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.6 },
                "-=0.6"
            );

        // 2. 3D Dashboard Enter Animation
        tl.fromTo(dashboardRef.current,
            { rotationY: 45, rotationX: 20, opacity: 0, z: -500 },
            { rotationY: -15, rotationX: 10, opacity: 1, z: 0, duration: 1.5, ease: "power2.out" },
            "-=1.2"
        );

        // 3. Floating Icons Pop In
        tl.fromTo(".float-icon",
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, stagger: 0.2, ease: "elastic.out(1, 0.5)", duration: 1.2 },
            "-=1"
        );

        // 4. Chart Bars Growth Animation
        gsap.utils.toArray(".chart-bar").forEach((bar: any, index) => {
            gsap.fromTo(bar,
                { height: "0%" },
                {
                    height: `${Math.random() * 60 + 30}%`,
                    duration: 1.5,
                    ease: "power2.out",
                    delay: 1.5 + index * 0.1
                }
            );
        });

        // Continuous Floating Animation for Dashboard
        gsap.to(dashboardRef.current, {
            y: 20,
            rotationY: -5,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Floating Icons separate float
        gsap.to(".float-icon", {
            y: -15,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                each: 0.5,
                from: "random"
            }
        });

        // Intersection Observer for Features
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    gsap.fromTo(entry.target.querySelectorAll(".feature-card"),
                        { y: 100, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" }
                    );
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        if (featuresRef.current) {
            observer.observe(featuresRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div className="landing-container">
            {/* Background Grid */}
            <div className="hero-bg-grid"></div>

            {/* Hero Section */}
            <section className="hero-section" ref={heroRef}>
                <div className="hero-content">
                    <span className="hero-badge">New v2.0 Release</span>
                    <h1 className="hero-title">
                        Quản Trị Doanh Nghiệp <br />
                        Thông Minh & Toàn Diện
                    </h1>
                    <p className="hero-subtitle">
                        Tích hợp ERP, CRM & HRM trong một nền tảng duy nhất.
                        Tự động hóa quy trình, tối ưu hiệu suất và đưa ra quyết định dựa trên dữ liệu thực.
                    </p>
                    <div className="cta-group">
                        <button className="cta-button cta-primary" onClick={() => navigate('/auth/login')}>
                            Bắt Đầu Miễn Phí
                        </button>
                        <button className="cta-button cta-secondary">
                            Xem Demo
                        </button>
                    </div>
                </div>

                {/* 3D Dashboard Mockup */}
                <div className="hero-visual">
                    <div className="glow-orb orb-1"></div>
                    <div className="glow-orb orb-2"></div>

                    <div className="dashboard-card" ref={dashboardRef}>
                        {/* Mock Dashboard UI */}
                        <div className="dash-header">
                            <div style={{ width: '20%', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px' }}></div>
                            <div style={{ width: '10%', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px' }}></div>
                        </div>
                        <div className="dash-sidebar"></div>
                        <div className="dash-main">
                            <div className="stat-row">
                                <div className="stat-card"></div>
                                <div className="stat-card"></div>
                                <div className="stat-card"></div>
                            </div>
                            <div className="chart-area">
                                <div className="chart-bar" style={{ left: '10%' }}></div>
                                <div className="chart-bar" style={{ left: '30%' }}></div>
                                <div className="chart-bar" style={{ left: '50%' }}></div>
                                <div className="chart-bar" style={{ left: '70%' }}></div>
                                <div className="chart-bar" style={{ left: '90%' }}></div>
                            </div>
                        </div>

                        {/* Floating 3D Elements */}
                        <div className="float-icon icon-crm"><FaUserFriends /></div>
                        <div className="float-icon icon-chart"><FaChartLine /></div>
                        <div className="float-icon icon-cloud"><FaCloud /></div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section" ref={featuresRef}>
                <h2 className="section-title">Nền Tảng All-in-One</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ color: '#6366f1', background: 'rgba(99, 102, 241, 0.1)' }}>
                            <FaRocket />
                        </div>
                        <h3 className="feature-title">Tự Động Hóa 100%</h3>
                        <p className="feature-desc">Loại bỏ các quy trình thủ công lặp lại. Auto-workflow giúp đội ngũ tập trung vào công việc cốt lõi.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ color: '#ec4899', background: 'rgba(236, 72, 153, 0.1)' }}>
                            <FaShieldAlt />
                        </div>
                        <h3 className="feature-title">Bảo Mật Enterprise</h3>
                        <p className="feature-desc">Mã hóa tiêu chuẩn ngân hàng, phân quyền chi tiết RBAC và Audit Log minh bạch.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.1)' }}>
                            <FaCogs />
                        </div>
                        <h3 className="feature-title">Tùy Biến Linh Hoạt</h3>
                        <p className="feature-desc">Thiết kế module linh động, dễ dàng mở rộng và tích hợp API với bên thứ 3.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-box" style={{ color: '#f59e0b', background: 'rgba(245, 158, 11, 0.1)' }}>
                            <FaCheckCircle />
                        </div>
                        <h3 className="feature-title">Real-time Analytics</h3>
                        <p className="feature-desc">Báo cáo thời gian thực, dashboard trực quan giúp ra quyết định chính xác tức thì.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
