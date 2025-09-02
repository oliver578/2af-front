import React from "react";
import Plan from "../../components/company/Plan";
import CompanyDashbordLayout from "../../layout/CompanyDashbordLayout";
import withAuth from "../../auth/withAuth";


function PlansBilling() {
  return (
    <CompanyDashbordLayout>
      <Plan />
    </CompanyDashbordLayout>
  );
}

export default withAuth(PlansBilling);
