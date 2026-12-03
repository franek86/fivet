import { Badge, badgeVariants } from "../SingleUserProfileSection.styles.js";

const StatusUserBadge = ({ status }) => {
  const variant = badgeVariants[status] || badgeVariants.DEFAULT;

  return (
    <Badge $variant={variant}>
      <span />
      {status || "UNKNOWN"}
    </Badge>
  );
};

export default StatusUserBadge;
