import { useUser } from "../../hooks/useAuth.js";
import VerificationBannerStatus from "../VerificationBannerStatus.jsx";
import UserDashboard from "../UserDashboard.jsx";
import DashboardHeader from "../../features/dashboard/components/DashboardHeader.jsx";

const BrokerDashboard = () => {
  const { data: user } = useUser();
  const status = user.brokerProfile?.verificationStatus;
  return (
    <div>
      <VerificationBannerStatus status={status} />
      <DashboardHeader user={user} role={user.role} />
      <UserDashboard />
    </div>
  );
};

export default BrokerDashboard;
