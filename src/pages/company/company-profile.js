import React from "react";
import CompanyProfiles from "../../components/company/CompanyProfile";
import CompanyDashbordLayout from "../../layout/CompanyDashbordLayout";
import withAuth from "../../auth/withAuth";


function CompanyProfile() {
  return (
    <CompanyDashbordLayout>
      <CompanyProfiles />
    </CompanyDashbordLayout>
  );
}

export default withAuth(CompanyProfile);
