import { useLayoutEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import ApiRequest from "../../service/axios";
import { Bars } from "react-loader-spinner";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../../redux/slice/auth";

const PrivateRoute = () => {
  const dispatch = useDispatch();
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const location = useLocation();

  useLayoutEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await ApiRequest.get("/user/auth-check");
        setIsAuthenticated(data.isAuthenticated);

        if (data.isAuthenticated) {
          const refreshedProfile = await ApiRequest.get("/user/user-details");
          if (refreshedProfile.success) {
            dispatch(setUserDetails(refreshedProfile.data));
          }
        }
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  // Wait until backend verifies the cookie
  if (isAuthenticated === null) {
    return (
      <div className="w-dvw h-dvh flex items-center justify-center">
        <Bars
          height={50}
          width={50}
          color="#4fa94d"
          wrapperStyle={{}}
          wrapperClass=""
          visible={true}
          ariaLabel="oval-loading"
          secondaryColor="#4fa94d"
          strokeWidth={2}
          strokeWidthSecondary={2}
        />
      </div>
    );
  }

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location.pathname }} />
  );
};

export default PrivateRoute;
