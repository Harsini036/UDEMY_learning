import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import * as ROUTES from "./constants/routes";
import "bootstrap/dist/css/bootstrap.min.css";
import { Toaster } from "react-hot-toast";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import Course from "./pages/Course";
import TechCourses from "./pages/TechCourses";
import Cart from "./pages/Cart";
import NonTechCourses from "./pages/NonTechCourses";
import Order from "./pages/Order";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.SIGN_UP} element={<SignUp />} />
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.PROFILE} element={<Profile />} />
          <Route path={ROUTES.COURSES} element={<Courses />} />
          <Route path={ROUTES.COURSE} element={<Course />} />
          <Route path={ROUTES.TECH_COURSE} element={<TechCourses />} />
          <Route path={ROUTES.NON_TECH_COURSE} element={<NonTechCourses />} />
          <Route path={ROUTES.CART} element={<Cart />} />
          <Route path={ROUTES.ORDER} element={<Order />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="top-right"
        gutter={12}
        containerStyle={{ marginTop: "60px", marginRight: "20px" }}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 5000,
          },
          style: {
            fontSize: "16px",
            maxWidth: "500px",
            padding: "16px 24px",
          },
        }}
      />
    </>
  );
}

export default App;
