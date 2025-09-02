import React from "react";
import CompanyJobListArea from "../../components/company/CompanyJobListArea";
import CompanyDashbordLayout from "../../layout/CompanyDashbordLayout";
import withAuth from "../../auth/withAuth";


function CompanyJobList() {
  return (
    <CompanyDashbordLayout>
      <CompanyJobListArea />
    </CompanyDashbordLayout>
  );
}

export default withAuth(CompanyJobList);
