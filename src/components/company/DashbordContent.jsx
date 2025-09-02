import Link from "next/link";
import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import ApplicantModal from "./CompanySettingArea/ApplicantModal";
import axiosPrivate from "../../auth/AxiosPrivate";
import moment from "moment/moment";
import { useAuth } from "../../auth/AuthContext";
import { useTranslation } from "react-i18next";

import Cookies from 'js-cookie';

function  DashbordContent() {
  const {connectedUser, avatar} = useAuth();
  const [applicationList, setApplicationList] = useState([]);
  const [applicationsCount, setApplicationsCount] = useState(0);
  const [activeJobsCount, setActiveJobsCount] = useState(0);
  const [waitingJobsCount, setWaitingJobsCount] = useState(0);
  const [expiredJobsCount, setExpiredJobsCount] = useState(0);
  const { t } = useTranslation();

useEffect(() => {
  if(connectedUser?.id) getData();
}, [connectedUser])

const getData = async () => {
  try {
    const response = await axiosPrivate.get(`dashboard/companyData`);
    setApplicationList(response.data.lastApplications.content)
    setActiveJobsCount(response.data.activeJobsCount)
    setWaitingJobsCount(response.data.waitingJobsCount)
    setExpiredJobsCount(response.data.expiredJobsCount)
    setApplicationsCount(response.data.applicationsCount)
  }
  catch (error) {
    console.error("Error fetching applications:", error);
  }
}

  return (
    <>
      <div className="col-lg-12">
        <div className="dashboard-inner">
          <div className="author-and-action-btn-area two mb-20">
            <div className="author-area two">
              <div className="author-img">
                <img src={avatar} alt="" />
              </div>
              <div className="author-content">
                <span>{t("dashbordContent.bonjour")}</span>
                <h4>{connectedUser.name}</h4>
              </div>
            </div>
            <div className="action-btn-group">
              <ul>
                <li>
                  <Link legacyBehavior href="/company/company-profile">
                    <a>
                      <span>
                        <img src="/assets/images/icon/edit2.svg" alt="" />
                      </span>
                      {t("dashbordContent.editerProfil")}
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
                    <p>{t("dashbordContent.candidatures")}</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        <CountUp
                          start={0}
                          end={applicationsCount}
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
                    <p>{t("dashbordContent.offresActives")}</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        {" "}
                        <CountUp
                          start={0}
                          end={activeJobsCount}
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
                    <p>{t("dashbordContent.offresEnAttente")}</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        {" "}
                        <CountUp
                          start={0}
                          end={waitingJobsCount}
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
                    <p>{t("dashbordContent.offresCloturees")}</p>
                    <div className="d-flex align-items-center">
                      <h3 className="odometer">
                        {" "}
                        <CountUp
                          start={0}
                          end={expiredJobsCount}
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
            <h5>{t("dashbordContent.listeCandidatures")}</h5>
            <div className="table-wrapper2">
              <table className="eg-table table category-table mb-0">
                <tbody>
                {applicationList.length > 0 ? (
                  applicationList.map((app) => (
                      <tr key={app.id}>
                        <td data-label="Candidate Name">
                          <div className="employee-info">
                            <div className="employee-img">
                              <img src={ app.candidate.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${app.candidate.avatarId}/get` : '/assets/images/avatar.png'} alt="" />
                            </div>
                            <div className="employee-content">
                              <button
                                type="button"
                                className="btn btn-primary"
                                data-bs-toggle="modal"
                                data-bs-target="#exampleModal"
                              >
                                {app.candidate.firstname} {app.candidate.lastname}
                              </button>
                              {/* Modal */}
                              <ApplicantModal />
                              
                              <p>
                                <span>{t("dashbordContent.candidateLe")}</span> {moment(app.appliedAt).format('DD-MM-YYYY')}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td data-label="Carrer Summary">
                          <div className="carrer-summary" >
                            <h6>
                              {app.company?.name} &nbsp;{" "}
                              <span className="employee-content">{app.job.profession}</span>
                            </h6>
                            <ul>
                              <li>
                                <span>{t("dashbordContent.experience")}</span> {app.job.experienceYear}ans
                              </li>
                              <li>
                                <span>{t("dashbordContent.salaire")}</span> {app.job.salary?.label}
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
                                  {t("dashbordContent.selectionner")}
                                </button>
                              </li>
                              <li>
                                <button className="reject">
                                  <img
                                    src="/assets/images/icon/rejected-icon.svg"
                                    alt=""
                                  />{" "}
                                  {t("dashbordContent.rejeter")}
                                </button>
                              </li>
                            </ul>
                          </div>
                        </td>
                      </tr>))
                    ) : (
                        <tr>
                          <td colSpan={3}>{t("dashbordContent.aucuneCandidature")}</td>
                          </tr>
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
