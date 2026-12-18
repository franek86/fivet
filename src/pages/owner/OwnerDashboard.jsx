import { useUser } from "../../hooks/useAuth.js";

import VerificationBannerStatus from "../VerificationBannerStatus.jsx";
import DashboardWelcome from "../../components/dashboard/DashboardWelcome.jsx";
import UserDashboard from "../UserDashboard.jsx";

const OwnerDashboard = () => {
  const { data: user } = useUser();
  const status = user.ownerProfile?.verificationStatus;
  return (
    <>
      <VerificationBannerStatus status={status} />
      <DashboardWelcome user={user} />

      <UserDashboard />
    </>
  );
};

export default OwnerDashboard;
