export const DEVICE = {
  sm: "640px",
  md: "48rem",
  lg: "64rem",
  xl: "80rem",
};

export const PRICING_PATH = "/pricing";

const BOAT_DETAILS_PATHS = {
  ADMIN: "/admin/vessels",
  BROKER: "/broker/vessels",
  OWNER: "/owner/vessels",
};

export const getBoatDetailsPath = (role, id) => `${BOAT_DETAILS_PATHS[role] ?? BOAT_DETAILS_PATHS.BROKER}/${id}`;
