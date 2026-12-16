import UserProfileList from "../../components/profile/UserProfileList.jsx";
import Title from "../../components/ui/Title.jsx";
import Unauthorized from "../Unauthorized.jsx";

import { useUser } from "../../hooks/useAuth.js";

function Users() {
  const { data: user } = useUser();

  const admin = user?.role === "ADMIN";

  if (!admin) return <Unauthorized />;
  return (
    <>
      <div className='search-container'>
        <Title tag='h1'>Users</Title>
      </div>
      <UserProfileList />
    </>
  );
}

export default Users;
