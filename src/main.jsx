import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Login from "./Components/Auth/Login.jsx";
import ProtectedRoute from "./Route/ProtectedRoute";
import NewRequest from "./Components/NewRequest/NewRequest.jsx";
import RequestDetail from "./Components/RequestDetail/RequestDetail.jsx";
import AdminRequests from "./Components/Admin/AdminRequests.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminRequests />
      </ProtectedRoute>
    ),
  },
  { path: "/login", element: <Login /> },
  { path: '/new-request', element: <NewRequest /> },
{ path: '/requests/:id', element: <RequestDetail /> }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
