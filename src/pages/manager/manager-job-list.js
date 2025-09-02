import React from "react";
import ManagerJobListArea from "../../components/manager/ManagerJobListArea";
import ManagerDashbordLayout from "../../layout/ManagerDashbordLayout";


function ManagerJobList() {
  return (
    <ManagerDashbordLayout>
      <ManagerJobListArea />
    </ManagerDashbordLayout>
  );
}

export default ManagerJobList;
