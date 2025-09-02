import React from "react";
import DashbordContent from "../../components/company/DashbordContent";
import CompanyDashbordLayout from "../../layout/CompanyDashbordLayout";
import withAuth from "../../auth/withAuth";


function CompanyDashboard() {
  return (
    <CompanyDashbordLayout>
      <DashbordContent />
    </CompanyDashbordLayout>
  );
}

export default withAuth(CompanyDashboard);
