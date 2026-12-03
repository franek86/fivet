import Title from "../../components/ui/Title.jsx";
import NotificationsPage from "../../components/notification/Notifications.jsx";

function Notifications() {
  return (
    <>
      <div className='search-container'>
        <Title tag='h1'>Notifications</Title>
      </div>

      <NotificationsPage />
    </>
  );
}

export default Notifications;
