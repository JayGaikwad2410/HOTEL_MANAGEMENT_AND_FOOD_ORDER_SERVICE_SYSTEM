// import React from 'react';
// import './App.css';
// import { Route, Routes } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// import AdminNavBar from './AdminNavBar';
// import UserNavabar from './UserNavabar';  // Corrected import
// import AdminDashBord from './AdminDashBord';
// import UserDashBord from './UserDashBord';
// import Registration from './Registration';
// import MyRoomBooking from './MyRoomBooking';
// import AddRoom from './AddRoom';  // Ensure AddRoom is imported correctly
// import ShowAdminorder from './ShowAdminorder';
// import { CartProvider } from './CartContext';

// function App() {
//   return (
//     <div className="App">
//       <AdminNavBar />
//       <h1 className="text-center my-4">Hotel Management System</h1>

//       <CartProvider>
//         <Routes>
//           {/* Authentication */}
//           <Route path="/" element={<Registration />} />

//           {/* Admin */}
//           <Route path="/AdminDashBord" element={<AdminDashBord />} />
//           <Route path="/AddRoom" element={<AddRoom />} />  {/* Ensure AddRoom is correctly defined here */}
//           <Route path="/ShowAdminorder" element={<ShowAdminorder />} />

//           {/* User */}
//           <Route path="/UserDashBord" element={<UserDashBord />} />
//           <Route path="/MyRoomBooking" element={<MyRoomBooking />} />

//           {/* Optional User Navbar */}
//           <Route path="/UserNavabar" element={<UserNavabar />} />
//         </Routes>
//       </CartProvider>
//     </div>
//   );
// }

// export default App;
import React from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

//import AdminNavBar from './AdminNavBar';
import UserNavBar from './UserNavBar';  // Corrected import
import AdminDashBord from './AdminDashBord';
import UserDashBord from './UserDashBord';
import Registration from './Registration';
import MyRoomBooking from './MyRoomBooking';
import AddRoom from './AddRoom';  // Ensure AddRoom is imported correctly
import ShowAdminorder from './ShowAdminorder';
import { CartProvider } from './CartContext';
import AddFood from './AddFood';
import ViewAdminFood from './ViewAdminFood';
import ShowAdminFoodOrder from './ShowAdminFoodOrder';
import ViewUserFood from './ViewUserFood';
import MyFoodOrders from './MyFoodOrders';

function App() {
//  const location = useLocation();  // Get the current location (route)
  
  return (
    <div className="App">
      {/* Conditionally render AdminNavBar based on the current route */}
      {/* {location.pathname !== "/" && <AdminNavBar />} */}
      {/* <h1 className="text-center my-4">Hotel Management System</h1> */}

      <CartProvider>
        <Routes>
          {/* Authentication */}
          <Route path="/" element={<Registration />} />

          {/* Admin */}
         <Route path="/AdminDashBord/*" element={<AdminDashBord />} />

          <Route path="/AddRoom" element={<AddRoom />} />
           <Route path="/AddFood" element={<AddFood />} />
          <Route path="/ShowAdminorder" element={<ShowAdminorder />} />
           <Route path="/ShowAdminFoodOrder" element={<ShowAdminFoodOrder />} />
 <Route path="/ViewAdminFood" element={<ViewAdminFood />} />
          {/* User */}
          <Route path="/UserDashBord" element={<UserDashBord />} />
          <Route path="/MyRoomBooking" element={<MyRoomBooking />} />
           <Route path="/ViewUserFood" element={<ViewUserFood />} />
            <Route path="/MyFoodOrders" element={<MyFoodOrders />} />

          {/* Optional User Navbar */}
          <Route path="/UserNavBar" element={<UserNavBar />} />
        </Routes>
      </CartProvider>
    </div>
  );
}

export default App;
