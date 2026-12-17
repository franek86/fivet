import { Route } from "react-router";
import CreateShip from "../pages/CreateShip.jsx";
import Events from "../pages/shared/Events.jsx";
import Notifications from "../pages/shared/Notifications.jsx";
import ProtectedRoute from "../pages/ProtectedRoute.jsx";
import AddressBook from "../pages/shared/AddressBook.jsx";
import Settings from "../pages/shared/Settings.jsx";
import Prices from "../pages/shared/Prices.jsx";

export const SharedRoutes = (
  <Route element={<ProtectedRoute allowedRoles={["ADMIN", "BROKER", "OWNER"]} />}>
    <Route path='/vessels/create' element={<CreateShip />} />
    <Route path='/pricing' element={<Prices />} />
    <Route path='/address-book' element={<AddressBook />} />
    <Route path='/events' element={<Events />} />
    <Route path='/notifications' element={<Notifications />} />
    <Route path='/settings' element={<Settings />} />
  </Route>
);
