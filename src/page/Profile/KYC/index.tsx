// Global style.css
import "../global.css";

const KYC: React.FC = () => {
  return (
    <div className="page">
      {/* Page Header */}
      <div className="container">
        <div className="page-header">
          <div>
            <h2 className="page-title">Đổi Module</h2>
            <p className="page-description">Trang này để đổi Module</p>
          </div>
        </div>

        {/* Profile Details Content */}
        <div className="page-content"></div>
      </div>
    </div>
  );
};
export default KYC;
