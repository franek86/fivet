import { useUser } from "../../hooks/useAuth.js";
import BrokerDashboardHeader from "../../components/dashboard/broker/BrokerDashboardHeader.jsx";
import VerificationBannerStatus from "../VerificationBannerStatus.jsx";

const BrokerDashboard = () => {
  const { data: user } = useUser();
  const status = user.brokerProfile?.verificationStatus;
  return (
    <div>
      <VerificationBannerStatus status={status} />
      <BrokerDashboardHeader />
    </div>
  );
};

export default BrokerDashboard;
