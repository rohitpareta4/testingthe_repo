


// 'use client';
// import PersonIcon from '@mui/icons-material/Person';
// import NotificationsIcon from '@mui/icons-material/Notifications';
// // import SettingsIcon from '@mui/icons-material/Settings';
// import HomeIcon from '@mui/icons-material/Home';
// import FolderIcon from '@mui/icons-material/Folder';
// import SettingsIcon from '@mui/icons-material/Settings';
// import GroupIcon from '@mui/icons-material/Group';
// import MessageIcon from '@mui/icons-material/Message';
// import LogoutIcon from '@mui/icons-material/Logout';

// const Sidebar = () => {
//   return (
//     <div className="bg-white h-screen w-[305px] flex flex-col items-center relative">
//       {/* Logo */}
//       <img
//         src="/Head.png"
//         alt="Logo"
//         className="h-[27px] w-[305px] mt-[53px]"
//       />

//       {/* Profile Image */}
//       <div className="mt-[50px] w-[130px] h-[130px] rounded-full overflow-hidden border-4 border-blue-400">
//         <img
//           src="/User.png"
//           alt="Profile"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* User Info */}
//       <div className="text-center mt-6">
//         <h2 className="text-base font-semibold text-[#6B7A99]">Hello Alfred Bryant</h2>
//         <p className="text-sm text-[#ADB8CC]">Sr. Manager</p>
//         <p className="text-sm text-[#1E5EFF] font-medium">ABC Technologies</p>
//       </div>

//       {/* Icons Row */}
//       <div className="flex gap-4 mt-6">
//         <div className="flex items-center justify-center bg-gray-100 p-2 rounded-full text-gray-600">
//           <PersonIcon />
//         </div>
//         <div className="flex items-center justify-center bg-gray-100 p-2 rounded-full text-gray-600">
//           <NotificationsIcon />
//         </div>
//         <div className="flex items-center justify-center bg-gray-100 p-2 rounded-full text-gray-600">
//           <SettingsIcon />
//         </div>
//       </div>

//       <div className='flex flex-col justify-center items-center  top-[472px]  left-[16px]'>
//         <button className='flex justify-center items-left bg-[blue]  h-[44px] w-[271px] '>
//             <HomeIcon className='text-[#7E84A3]'/>
//             <span className='text-[#5A607F]'>Home</span>
//             </button>
//           <button className='flex h-[44px] w-[271px]'>
//             <FolderIcon className='text-[#7E84A3]'/>
//             <span className='text-[#5A607F]'>My Profile</span>
//             </button>
//               <button className='flex h-[44px] w-[271px]'>
//                 <SettingsIcon className='text-[#7E84A3]'/>
//             <span className='text-[#5A607F]'>Settings</span>
//             </button>
//               <button className='flex h-[44px] w-[271px]'>
//                 <GroupIcon className='text-[#7E84A3]'/>
//             <span className='text-[#5A607F]'>Team Member</span>
//             </button>
//               <button className='flex h-[44px] w-[271px]'>
//                 <MessageIcon className='text-[#7E84A3]'/>
//             <span className='text-[#5A607F]'>Chat</span>
//             </button>
//               <button className='flex h-[44px] w-[271px]'>
//                 <LogoutIcon className='text-[#7E84A3]'/>
//             <span className='text-[#5A607F]'>Log out</span>
//             </button>
        
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


'use client';
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupIcon from '@mui/icons-material/Group';
import MessageIcon from '@mui/icons-material/Message';
import LogoutIcon from '@mui/icons-material/Logout';

const Sidebar = () => {
  return (
    <div className="bg-white h-screen w-[305px] flex flex-col items-center relative">
      {/* Logo */}
      <img
        src="/Head.png"
        alt="Logo"
        className="h-[27px] w-[305px] mt-[53px]"
      />

      {/* Profile Image */}
      <div className="mt-[50px] w-[130px] h-[130px] rounded-full overflow-hidden border-4 border-blue-400">
        <img
          src="/User.png"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>

      {/* User Info */}
      <div className="text-center mt-6">
        <h2 className="text-base font-semibold text-[#6B7A99]">Hello Alfred Bryant</h2>
        <p className="text-sm text-[#ADB8CC]">Sr. Manager</p>
        <p className="text-sm text-[#1E5EFF] font-medium">ABC Technologies</p>
      </div>

      {/* Icons Row */}
      <div className="flex gap-6 mt-6 h-[40px] w-[162px]">
        <div className="flex items-center justify-center bg-gray-100 p-2 rounded-full text-gray-600">
          <PersonIcon />
        </div>
        <div className="flex items-center justify-center bg-gray-100 p-2 rounded-full text-gray-600">
          <NotificationsIcon />
        </div>
        <div className="flex items-center justify-center bg-gray-100 p-2 rounded-full text-gray-600">
          <SettingsIcon />
        </div>
      </div>

      {/* Button Section */}
      <div className="absolute top-[472px] left-[16px]">
        <button className="flex justify-start items-center bg-blue-500 h-[44px] w-[271px] gap-[2px]  text-white">
          <HomeIcon className="text-[#7E84A3]" />
          <span className="text-[#5A607F] ml-2">Home</span>
        </button>
        <button className="flex justify-start items-center h-[44px] w-[271px] gap-[2px]    text-[#5A607F]">
          <FolderIcon className="text-[#7E84A3]" />
          <span>My Profile</span>
        </button>
        <button className="flex justify-start items-center h-[44px] w-[271px] gap-[2px]   text-[#5A607F]">
          <SettingsIcon className="text-[#7E84A3]" />
          <span>Settings</span>
        </button>
        <button className="flex justify-start items-center h-[44px] w-[271px] gap-[2px]   text-[#5A607F]">
          <GroupIcon className="text-[#7E84A3]" />
          <span>Team Member</span>
        </button>
        <button className="flex justify-start items-center h-[44px] w-[271px] gap-[2px]   text-[#5A607F]">
          <MessageIcon className="text-[#7E84A3]" />
          <span>Chat</span>
        </button>
        <button className="flex justify-start items-center h-[44px] w-[271px] gap-[2px]  text-[#5A607F]">
          <LogoutIcon className="text-[#7E84A3]" />
          <span>Log out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;




