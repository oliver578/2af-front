import React from "react";
import CompanySettingArea from "../../components/company/CompanySettingArea/CompanySettingArea";
import CompanyDashbordLayout from "../../layout/CompanyDashbordLayout";
import withAuth from "../../auth/withAuth";


function CompanySetting() {
  return (
    <CompanyDashbordLayout>
      <CompanySettingArea />
    </CompanyDashbordLayout>
  );
}

export default withAuth(CompanySetting);
