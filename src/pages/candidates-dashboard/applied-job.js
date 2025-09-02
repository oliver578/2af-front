import Link from "next/link";
import React, { useEffect, useState } from "react";
import CandidateLayout from "../../layout/CandidateLayout";
import axiosPrivate from "../../auth/AxiosPrivate";
import PaginatedPage from "../../components/pagination/PaginatedPage";

import moment from "moment/moment";
import "moment/locale/fr"; 
import { useAuth } from "../../auth/AuthContext";
import withAuth from "../../auth/withAuth";
import { useTranslation } from "react-i18next";

function AppliedJob() {
  const { connectedUser } = useAuth();
  const { t } = useTranslation();
  const [applicationList, setApplicationList] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    size: 4
  });

  useEffect(() => {
    if(connectedUser?.id) getApplications(pagination.currentPage);
  }, [connectedUser]);

  const getApplications = async (page = 0) => {
    const response = await axiosPrivate.get(`applications/search/${connectedUser?.id}/candidate`, {
      params: {
        page: page,
        size: pagination.size,
        query: '',
        sortField: 'id',
        sortDirection: 'desc'
      }
    });
    setApplicationList(response.data.content);
    setPagination({
      currentPage: response.data.number + 1,
      totalPages: response.data.totalPages,
      totalElements: response.data.totalElements,
      size: response.data.size
    });
  };

  const handlePageChange = (newPage) => {
    getApplications(newPage - 1); 
  };

  return (
    <CandidateLayout>
      <div className="col-lg-9">
        <div className="applied-job-area">
          <div className="table-wrapper">
            <div className="table-title-filter">
              <div className="section-title">
                <h5>{t("appliedJobPage.title")}</h5>
              </div>
            </div>
            <table className="eg-table table category-table mb-30">
              <thead>
                <tr>
                  <th>{t("appliedJobPage.offerHeader")}</th>
                  <th>{t("appliedJobPage.applicationDateHeader")}</th>
                  <th>{t("appliedJobPage.companyHeader")}</th>
                  <th>{t("appliedJobPage.statusHeader")}</th>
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
                      <img src={application.job.company?.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${application.job.company?.avatarId}/get` : '/assets/images/company-logo.png'}  alt="" />
                      </div>
                      <div className="company-details">
                        <div className="top">
                          <h6>
                            <Link legacyBehavior href={`/job-details/${application.id}`}>
                              <a>{application.job?.title}</a>
                            </Link>
                          </h6>
                          <span>
                            <img
                              src="/assets/images/icon/calender2.svg"
                              alt=""
                            />{" "}
                            {moment(application.job?.createdAt).format("DD-MM-YYYY")}
                            {/* {moment(application.job?.publishedAt).format("DD-MM-YYYY")} */}
                          </span>
                        </div>
                        <ul>
                          {/* <li>
                            <img
                              src="/assets/images/icon/location.svg"
                              alt=""
                            />
                          {application.job?.location ? `${application.job.location.name}, ${application.job.location.country?.label || ""}` : t("appliedJobPage.unavailableLocation")}
                          </li> */}
                          <li>
                            <img src="/assets/images/icon/arrow2.svg" alt="" />
                            <p>
                              <span className="title">{t("appliedJobPage.salaryLabel")}</span>
                              <span className="time">{application.job.salary?.label}</span>
                            </p>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </td>
                  <td data-label="Apply Job">
                    {moment(application.appliedAt).locale("fr").format("DD MMMM, YYYY")}
                  </td>
                  <td data-label="Company">
                    <Link legacyBehavior href={`/company-details/${application.job?.company?.id}`}>
                      <a className="view-btn">{application.job?.company?.name}</a>
                    </Link>
                  </td>
                  <td data-label="Status">
                    <button className="eg-btn purple-btn">{t("appliedJobPage.viewButton")}</button>
                  </td>
                </tr> );
                  })
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center">{t("appliedJobPage.noApplications")}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="pagination-table-info">
              <div className="table-info">
                <span>
                  {pagination.totalElements > 0
                      ? t("appliedJobPage.resultsDisplayed", {
                          start: Math.min(pagination.size, applicationList.length),
                          total: pagination.totalElements,
                        })
                      : t("appliedJobPage.noResults")}
                </span>
              </div>
              
             
              <PaginatedPage
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
                maxPagesToShow={5}
                className="mb-40"
              />
            </div>
          </div>
        </div>
      </div>
    </CandidateLayout>
  );
}

export default withAuth(AppliedJob);