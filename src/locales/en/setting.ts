export default {
    title: "System Settings",
    subtitle: "Manage general configurations",
    save: "Save Settings",
    general: {
        title: "General Settings",
        appName: "Application Name",
        language: "Default Language",
        theme: "Theme Mode",
    },
    notifications: {
        title: "Notifications",
        email: "Email Notifications",
        system: "System Notifications",
    },
    security: {
        title: "Security",
        mfa: "Two-Factor Authentication",
        sessionTimeout: "Session Timeout (minutes)",
    },
    staff: {
        title: "Staff",
        requireAvatar: "Require Avatar",
        requireAvatarDesc: "Employees must have a profile picture",
        requireCV: "Require CV",
        requireCVDesc: "Must upload CV (.pdf, .doc)",
        requireHealthCert: "Require Health Certificate",
        requireHealthCertDesc: "Must upload health certificate",
        defaultLogo: "Default Company Logo",
        defaultLogoDesc: "Displayed on profiles and documents",
        uploadHint: "Drag or select file (PDF, PNG, JPG)"
    },
    article: {
        title: "Articles",
        maxPosts: "Max Posts/Day",
        maxPostsDesc: "Limit number of posts per day",
        approver: "Approver",
        approverDesc: "Role authorized to approve posts",
        autoApprove: "Auto Approve",
        autoApproveDesc: "Posts published immediately without review"
    },
    department: {
        title: "Departments",
        maxMembers: "Max Members",
        maxMembersDesc: "Limit employees per department",
        requireManager: "Require Manager",
        requireManagerDesc: "Department must have a manager"
    },
    attendance: {
        title: "Attendance",
        shifts: "Shift Configuration",
        morningStart: "Morning Start",
        morningEnd: "Morning End",
        afternoonStart: "Afternoon Start",
        afternoonEnd: "Afternoon End",
        allowLate: "Allow Late Check-in",
        allowLateDesc: "Allow check-in within 15 minutes after start time"
    }
};
