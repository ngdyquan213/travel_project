import { Outlet, ScrollRestoration } from "react-router-dom";
import RootNavbar from "../components/public/RootNavbar";
import RootFooter from "../components/public/RootFooter";

export default function PublicLayout() {
  return (
    <div className="app">
      <RootNavbar />
      {/* <main className="main"> */}
        <Outlet />
      {/* </main> */}
      <RootFooter />
      {/* ScrollRestoration chỉ hoạt động đúng trong data router; nếu chưa dùng thì bỏ cũng ok */}
    </div>
  );
}
