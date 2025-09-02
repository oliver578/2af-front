import axiosPrivate from "../../auth/AxiosPrivate";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import moment from "moment";
import "moment/locale/fr"; 
import { useAuth } from "../../auth/AuthContext";
import { useTranslation } from "react-i18next";

function DefaultContent() {

  const {connectedUser, avatar} = useAuth();
  
  const { t } = useTranslation();
  const [applicationList, setApplicationList] = useState([]);

useEffect(() => {
  if(connectedUser?.id) {
    getApplications();
  }
}, [connectedUser])

const getApplications = async () => {
  const response = await axiosPrivate.get(`dashboard/candidateData`);
  setApplicationList(response.data.lastApplications.content)
}


  return (
    <div className="col-lg-9">
      <div className="dashboard-inner">
        <div className="author-area">
          <div className="author-img">
            <img src={avatar} alt="" />
          </div>
          <div className="author-content">
            <span>{t("defaultContent.greeting")}</span>
            <h4>{connectedUser.firstname} {connectedUser.lastname}</h4>
          </div>
        </div>
        <div className="table-wrapper">
          <h5 className="title">{t("defaultContent.recentApplicationsTitle")}</h5>
          <div className="scroll-table">
            <table className="eg-table table category-table mb-0">
              <thead>
                <tr>
                  <th>{t("defaultContent.offerHeader")}</th>
                  <th>{t("defaultContent.applicationDateHeader")}</th>
                  <th>{t("defaultContent.companyHeader")}</th>
                </tr>
              </thead>
              <tbody>
              {applicationList.length > 0 ? (
                applicationList.map((application) => {
                return (
                <tr key={application.id}>
                  <td data-label="Job Title">
                    <div className="company-info">
                      <div className="logo">
                        <img
                          src={application.job.company?.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${application.job.company?.avatarId}/get` : "/assets/images/company-logo.png"} 
                          alt=""
                        />
                      </div>
                      <div className="company-details">
                        <div className="top">
                          <h6>
                            <Link legacyBehavior href={`/job-details/${application.job.id}`}>
                              <a>{application.job?.title || ''}</a>
                            </Link>
                          </h6>
                          <span>
                            <img
                              src="/assets/images/icon/calender2.svg"
                              alt=""
                            />{" "}
                            {moment(application.job?.createdAt).locale("fr").format("DD MMMM, YYYY")}
                          </span>
                        </div>
                        <ul>
                          <li>
                            <img
                              src="/assets/images/icon/location.svg"
                              alt=""
                            />
                           {application.job?.location ? `${application.job.location.name}, ${application.job.location.country?.label || ""}` : "Lieu indisponible"}
                          </li>
                         
                        </ul>
                      </div>
                    </div>
                  </td>
                  <td data-label="Apply Job">{moment(application.appliedAt).format("DD-MM-YYYY")}</td>
                  <td data-label="Company">
                    <Link legacyBehavior href={`/company-details/${application.job?.company?.id}`}>
                      <a className="view-btn">{application.job?.company?.name} </a>
                    </Link>
                  </td>
                </tr> );
                  })
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center">{t("defaultContent.noApplications")}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DefaultContent;
