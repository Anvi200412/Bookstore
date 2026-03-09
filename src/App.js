
//   //abc@123gmail.com -abc123
// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, AuthContext } from "./Context/Authcontext";
// import Navbar from "./Components/Navbar";
// import Categories from "./Components/Categories";
// import Mybook from "./Components/Mybook";
// import Dashboard from "./Components/Dashboard";
// import Login from "./Components/Login";
// import Register from "./Components/Register";
// import ProtectedRoute from "./Components/ProtectedRoute";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function AppRoutes() {
//   const { user } = React.useContext(AuthContext); 

//   return (
//     <Routes>
//       {!user ? (
//         <>
//           {/* Public Routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           {/* fallback for unknown public paths */}
//           <Route path="*" element={<Navigate to="/login" />} />
//         </>
//       ) : (
//         <>
//           {/* Authenticated Routes */}
//           {/* Default route: Dashboard */}
//           <Route
//             path="/"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/mybook"
//             element={
//               <ProtectedRoute>
//                 <Mybook />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/categories"
//             element={
//               <ProtectedRoute>
//                 <Categories />
//               </ProtectedRoute>
//             }
//           />

//           {/* fallback unknown authenticated paths */}
//           <Route path="*" element={<Navigate to="/" />} />
//         </>
//       )}
//     </Routes>
//   );
// }

// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         {/* Navbar visible only when user is logged in */}
//         <AuthContext.Consumer>
//           {({ user }) => user && <Navbar />}
//         </AuthContext.Consumer>

//         <AppRoutes />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./Context/Authcontext";
import Navbar from "./Components/Navbar";
import Categories from "./Components/Categories";
import Mybook from "./Components/Mybook";
import Dashboard from "./Components/Dashboard";
import Login from "./Components/Login";
import Register from "./Components/Register";
import ProtectedRoute from "./Components/ProtectedRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AppRoutes() {
  const { user } = React.useContext(AuthContext);

  return (
    <Routes>
      {!user ? (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      ) : (
        <>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/categories"
            element={
              <ProtectedRoute>
                <Categories />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mybook"
            element={
              <ProtectedRoute>
                <Mybook />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <AuthContext.Consumer>
          {({ user }) => user && <Navbar />}
        </AuthContext.Consumer>

        <AppRoutes />

        <ToastContainer
          position="top-right"
          autoClose={2000}
          theme="colored"
        />

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
