import DiplomaRepeterForm from "../../components/candidates/DiplomaRepeterForm";
import CandidateLayout from "../../layout/CandidateLayout";


function Formations() {
  return (
    <CandidateLayout>
      <div className="col-lg-9">
        <div className="edit-profile-inner">
          <div className="form-wrapper">
            <DiplomaRepeterForm />
          </div>
        </div>
      </div>
    </CandidateLayout>
  );
}

export default Formations;
