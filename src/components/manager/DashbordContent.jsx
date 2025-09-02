import Link from "next/link";
import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import applicantData from "../../data/newAppliedList.json";
import ApplicantModal from "./ManagerSettingArea/ApplicantModal";
import axiosPrivate from "../../auth/AxiosPrivate";
import moment from "moment/moment";
import { useAuth } from "../../auth/AuthContext";


function DashbordContent() {
  const {connectedUser} = useAuth();
  const [applicationList, setApplicationList] = useState([]);

useEffect(() => {
  if(connectedUser?.id) getApplicantions();
}, [connectedUser])

const getApplicantions = async () => {
  const response = await axiosPrivate.get(`applications/search`, {
    params: {
      page: 0,
      size: 5,
      query: '',
      sortField: 'id',
      sortDirection: 'desc'
    }
  });
  setApplicationList(response.data.content)
  }



  return (
    <>
      <div className="col-lg-12">
        <div className="dashboard-inner">
          <div className="author-and-action-btn-area two mb-20">
            <div className="author-area two">
              <div className="author-img">
                <img src="/assets/images/bg/company-img2.png" alt="" />
              </div>
              <div className="author-content">
                <span>Bonjour,</span>
                <h4>{connectedUser?.name}</h4>
              </div>
            </div>
            <div className="action-btn-group">
              <ul>
                <li>
                  <Link legacyBehavior href="/manager/manager-profile">
                    <a>
                      <span>
                        <img src="/assets/images/icon/edit2.svg" alt="" />
                      </span>
                      Editer vortre profil
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="counter-area">
            <div className="row g-4 justify-content-center mb-30">
              <div className="col-lg-3 col-sm-6">
                <div className="counter-single">
                  <div className="counter-icon">
                    <img src="/assets/images/icon/tt-applied.svg" alt="image" />
                  </div>
                  <div className="coundown">
                    <p>Candidatures totales</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        <CountUp
                          start={0}
                          end={30}
                          // enableScrollSpy={true}
                          duration={3}
                        />
                      </h3>
                      <span>+</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-sm-6">
                <div className="counter-single two">
                  <div className="counter-icon">
                    <img src="/assets/images/icon/save-job.svg" alt="image" />
                  </div>
                  <div className="coundown">
                    <p>Offres en cours</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        {" "}
                        <CountUp
                          start={0}
                          end={80}
                          // enableScrollSpy={true}
                          duration={3}
                        />
                      </h3>
                      <span>+</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-sm-6">
                <div className="counter-single three">
                  <div className="counter-icon">
                    <img
                      src="/assets/images/icon/pending-icon.svg"
                      alt="image"
                    />
                  </div>
                  <div className="coundown">
                    <p>Offres en attente</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        {" "}
                        <CountUp
                          start={0}
                          end={120}
                          // enableScrollSpy={true}
                          duration={3}
                        />
                      </h3>
                      <span>+</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-sm-6">
                <div className="counter-single four">
                  <div className="counter-icon">
                    <img
                      src="/assets/images/icon/closed-icon.svg"
                      alt="image"
                    />
                  </div>
                  <div className="coundown">
                    <p>Offres clôturées</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        {" "}
                        <CountUp
                          start={0}
                          end={900}
                          // enableScrollSpy={true}
                          duration={3}
                        />
                      </h3>
                      <span>+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="new-applied-job-area">
            <h5>Nouvelle liste de candidatures</h5>
            <div className="table-wrapper2">
              <table className="eg-table table category-table mb-0">
                <tbody>
                {applicationList.length > 0 ? (
                  applicationList.map((app) => (
                      <tr key={app.id}>
                        <td data-label="Candidate Name">
                          <div className="employee-info">
                            <div className="employee-img">
                              <img src="/assets/images/bg/employee-img1.png" alt="" />
                            </div>
                            <div className="employee-content">
                              <button
                                type="button"
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#exampleModal"
                              >
                                {app.job.title}
                              </button>
                              {/* Modal */}
                              <ApplicantModal />
                              
                              <p>
                                <span>Candidaté le:</span> {moment(app.appliedAt).format('DD-MM-YYYY')}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td data-label="Carrer Summary">
                          <div className="carrer-summary">
                            <h6>
                              {app.job?.company?.name} &nbsp;{" "}
                              <span>{app.candidate.profession}</span>
                            </h6>
                            <ul>
                              <li>
                                <span>Expérience:</span> 1 an
                              </li>
                              <li>
                                <span>Salaire:</span> {app.candidate.salary?.label}
                              </li>
                            </ul>
                          </div>
                        </td>
                        <td data-label="Actions">
                          <div className="action-btn-group">
                            <ul>
                              <li>
                                <button>
                                  <img
                                    src="/assets/images/icon/shortlist-icon.svg"
                                    alt=""
                                  />{" "}
                                  Sélectionner
                                </button>
                              </li>
                              <li>
                                <button className="reject">
                                  <img
                                    src="/assets/images/icon/rejected-icon.svg"
                                    alt=""
                                  />{" "}
                                  Rejeter
                                </button>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>))
                    ) : (
                          <p>Aucun candidat disponible.</p>
                        )}                     
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashbordContent;
