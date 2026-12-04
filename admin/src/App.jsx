import { Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/common/dashboard-layout";
import PrivateRoute from "./components/common/private-routes";

import Auth from "./pages/auth/auth";
import Home from "./pages/home/home";
import Orders from "./pages/product/product";
import AddOrder from "./pages/product/add-order";
import Users from "./pages/users/users";
import AddUser from "./pages/users/add-user";
import Roles from "./pages/roles/roles";
import AddRole from "./pages/roles/add-role";
import Profile from "./pages/auth/profile";

const App = () => (
  <Routes>
    <Route path="/login" element={<Auth />} />

    <Route element={<PrivateRoute />}>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/add" element={<AddUser />} />
        <Route path="/users/:id/edit" element={<AddUser />} />
        <Route path="/order" element={<Orders />} />
        <Route path="/order/add" element={<AddOrder />} />
        <Route path="/order/:id/edit" element={<AddOrder />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/roles/add" element={<AddRole />} />
        <Route path="/roles/:id/edit" element={<AddRole />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Route>
  </Routes>
);

export default App;
