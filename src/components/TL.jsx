import Navbar from './Navbar';
import Logo from './Logo.jsx';
import Search from './search.jsx';
import Voice from './voice.jsx';
import Notification from './Notification.jsx';
import Profile from './Profile.jsx';

const TL = () => {
  return (
    <div className="fixed top-0 left-0 z-50 flex items-center justify-between h-16 w-full bg-black border-b border-gray-700 px-4">
      <div className="flex items-center">
        <Navbar />
        <Logo />
      </div>
      <div className="flex items-center gap-2">
        <Search />
        <Voice />
      </div>
      <div className="flex items-center gap-2">
        <Notification />
        <Profile />
      </div>
    </div>
  );
};

export default TL;
