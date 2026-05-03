const StatCard = ({ icon, label, value, bgColor }) => {
    return (
      <div className="stat-card">
        <div className="stat-card-icon" style={{ background: bgColor }}>
          {icon}
        </div>
        <div className="stat-card-info">
          <h3>{value}</h3>
          <p>{label}</p>
        </div>
      </div>
    );
  };
  
  export default StatCard;