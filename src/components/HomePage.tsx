import { Navigate } from "react-router";
import { LastRequestStatus } from "./LastRequestStatus";
import { RequestPanel } from "./RequestPanel";

export function HomePage() {
  const role = sessionStorage.getItem("template-role");

  if (role !== "admin" && role !== "user") {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <RequestPanel />
      {role === "admin" && <LastRequestStatus />}
    </>
  );
}
