import ExperienceRepeterForm from "../../components/candidates/ExperienceRepeterForm";
import CandidateLayout from "../../layout/CandidateLayout";


function Experiences() {
    return (
        <CandidateLayout>
            <div className="col-lg-9">
                <div className="edit-profile-inner">
                    <div className="form-wrapper">
                        <ExperienceRepeterForm />
                    </div>
                </div>
            </div>
        </CandidateLayout>
    );
}

export default Experiences;
