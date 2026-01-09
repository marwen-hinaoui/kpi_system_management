import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRefreshAccessToken } from "../api/shared/refresh";

import DashboardHeader from "../components/header/DashboardHeader";
import DashboardSidebarUser from "../components/sidebar/user/DashboardSidebarUser";
import DashboardSidebarAdmin from "../components/sidebar/admin/DashboardSidebarAdmin";
import { Navigate } from "react-router-dom";
import { set_loading } from "../store/slices";
import { COLORS } from "../constant/colors";
import { FONTSIZE } from "../constant/fontSize";
import { Spin } from "antd";
import { useAppDispatch, useAppSelector } from "../store/store";

interface Props {
  allowedRoles: string[];
  children: React.ReactNode;
}
export const ProtectedRoutes = ({ children, allowedRoles }: Props) => {
  const isAuthenticated = useSelector(
    (state: any) => state.app.isAuthenticated
  );
  const isLoadingRefresh = useAppSelector(
    (state) => state.app.isLoadingRefresh
  );
  const token = useAppSelector((state) => state.app.tokenValue);
  const roleList = useAppSelector((state) => state.app.roleList);
  const fullname = useAppSelector((state) => state.app.fullname);
  const dispatch = useAppDispatch();
  const refreshAccessToken = useRefreshAccessToken();

  useEffect(() => {
    if (!token) {
      refreshAccessToken();
    }
  }, [isAuthenticated, token]);

  if (fullname === null || isAuthenticated === null || roleList === null) {
    dispatch(set_loading(true));
  }

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }
  const hasAccess = roleList?.some((role) => allowedRoles.includes(role));

  if (!hasAccess) {
    return <Navigate to="/unauthorized" />;
  }

  if (
    roleList.includes("AGENT_MUS") ||
    roleList.includes("DEMANDEUR") ||
    roleList.includes("GESTIONNAIRE_STOCK")
  ) {
    return (
      <div className="d-flex">
        <UserSidebar roleList={roleList} />
        <div
          style={{ backgroundColor: COLORS.BG }}
          className="d-flex flex-column w-100"
        >
          <DashboardHeader token={token} role={roleList} fullname={fullname} />
          <div style={{ marginTop: "63px" }}>{children}</div>
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              right: "20px",
              fontSize: FONTSIZE.PRIMARY,
            }}
          >
            V4.0
          </div>
        </div>
      </div>
    );
  }
  if (roleList.includes("Admin")) {
    return (
      <div className="d-flex">
        <DashboardSidebarAdmin />
        <div
          style={{ backgroundColor: COLORS.BG }}
          className="d-flex flex-column w-100"
        >
          <DashboardHeader token={token} role={["Admin"]} fullname={fullname} />
          <div style={{ marginTop: "63px" }}>{children}</div>
          <div
            style={{
              position: "fixed",
              bottom: "20px",
              right: "20px",
              fontSize: FONTSIZE.PRIMARY,
            }}
          >
            V4.0
          </div>
        </div>
      </div>
    );
  }
};
