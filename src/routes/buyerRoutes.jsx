import { Route } from "react-router";

import ProtectedRoute from "../pages/ProtectedRoute.jsx";
import BuyerDashboard from "../pages/buyer/BuyerDashboard.jsx";
import MyFavorites from "../pages/buyer/MyFavorites.jsx";

export const BuyerRoutes = (
  <Route element={<ProtectedRoute allowedRoles={["BUYER"]} />}>
    <Route path='/buyer/dashboard' element={<BuyerDashboard />} />
    <Route path='/buyer/favorites' element={<MyFavorites />} />
  </Route>
);
