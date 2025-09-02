import React, { useEffect } from "react";
import DefaultContent from "../../components/candidates/DefaultContent";
import CandidateLayout from "../../layout/CandidateLayout";
import withAuth from "../../auth/withAuth";

function DashboardPage() {
  return (
    <CandidateLayout>
      <DefaultContent />
    </CandidateLayout>
  );
}

export default withAuth(DashboardPage);
