import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { MainContent } from "../../constants/mainContent";
import {
  AuthenticatedUserRouters,
  AuthenticatedAdminRouters,
  LandingRouters,
} from "../../constants/routes";
import { loginUser } from "../../redux/slices/authSlice";
import { setLoading } from "../../redux/slices/loadingSlice";
import { toast } from "react-toastify";
import { adminLogin } from "../../api/admin.api";
import { persistor } from "../../redux/store";

const AdminLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const initialData = {
    email: "",
    password: "",
  };
  const [payload, setPayload] = useState(initialData);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    dispatch(setLoading(true));
    try {
      const response = await adminLogin(payload);
      console.log(response, "response");
      if (response?.success) {
        await dispatch(
          loginUser({
            token: response?.token,
            userId: response?.data?._id,
            role: response?.data?.role || response?.role,
            data: response?.data, 
          })
        );
        localStorage.setItem("adminId", response?.data?._id);
        
        // Flush Redux Persist to ensure state is saved to localStorage
        await persistor.flush();
        
        // Show success message
        Swal.fire({
          icon: "success",
          title: "Login Success",
          text: "Redirecting to admin panel...",
          timer: 1000,
          showConfirmButton: false,
        });
        
        // Wait a bit for Swal to show, then reload to ensure RouterPage picks up the persisted state
        setTimeout(() => {
          // Use window.location to force RouterPage to re-evaluate isLoggedIn state
          window.location.href = AuthenticatedAdminRouters.ADMIN_DASHBOARD;
        }, 1200);
      } else {
        toast.error(response?.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text:
          error?.response?.data?.message ||
          error.message ||
          "Something went wrong",
        timer: 3000,
      });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleChange = (e, field) => {
    const { value } = e.target;
    setPayload({
      ...payload,
      [field]: value,
    });
  };
  return (
    <>
      <div
        className="bg-slate-900 rounded-md text-white min-h-screen flex items-center justify-around p-4 main-bg-image"
        style={{ "--bg-image-url": `url(/bg.webp)` }}
      >
        <div className="w-full max-w-md bg-slate-800/40 backdrop-blur-lg border border-slate-700/50 rounded-2xl p-8 shadow-2xl text-center space-y-5">
          <div className="flex justify-center mb-6">
            <img src={MainContent.appLogo} alt="App Logo" className="h-12 cursor-pointer" onClick={() => navigate(LandingRouters.DASHBOARD)} />
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
          <div className="space-y-5">
            <div>
              <label className="text-sm text-start text-slate-400 mb-2 block">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={payload.email}
                onChange={(e) => handleChange(e, "email")}
              />
            </div>
            <div>
              <label className=" text-start text-sm text-slate-400 mb-2 block">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-3 px-4 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={payload.password}
                  onChange={(e) => handleChange(e, "password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
            <button
              className="w-full bg-blue-600 text-white p-4 rounded-xl font-semibold text-lg hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/30 md:col-span-2 mt-2"
              onClick={handleSubmit}
            >
              Login
            </button>
          </div>
        </div>
        <div className="hidden w-1/3 md:flex justify-end">
            <img src={MainContent.appLogo} alt="" />
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
