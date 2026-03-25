import UserProfile from "./UserProfile.jsx";

function Dashboard() {
  return (
    <div className="profile-grid">
      <UserProfile username="Aanish" age={22} isAdmin />
      <UserProfile username="Riya" age={24} isAdmin={false} />
      <UserProfile username="Kabir" age={20} />
    </div>
  );
}

export default Dashboard;
