
import React from "react";
import "./style/global.css"
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="profile-layout">
      {children}
    </div>
  );
}




