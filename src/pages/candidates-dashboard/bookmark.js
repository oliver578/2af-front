import Link from "next/link";
import React, { useEffect, useState } from "react";
import CandidateLayout from "../../layout/CandidateLayout";
import axiosPrivate from "../../auth/AxiosPrivate";

import moment from "moment";
import "moment/locale/fr"; 
import { useAuth } from "../../auth/AuthContext";
import withAuth from "../../auth/withAuth";
import { useTranslation } from "react-i18next";
import PaginatedPage from "../../components/pagination/PaginatedPage";

function Bookmark() {
  const {connectedUser} = useAuth();
  const { t } = useTranslation();
  const [jobList, setJobList] = useState([]);
  const [pagination, setPagination] = useState({
      currentPage: 0,
      totalPages: 0,
      totalElements: 0,
      size: 4
    });

  useEffect(() => {
    if(connectedUser?.id) getJobs(pagination.currentPage);
  }, [connectedUser]);
  
  const getJobs = async (page = 0) => {
    const response = await axiosPrivate.get(`jobs/suggested/search/${connectedUser?.id}/candidate`, {
    params: {
      page: page,
      size: pagination.size,
      query: '',
      sortField: 'id',
      sortDirection: 'desc'
    }
  });
  setJobList(response.data.content);
  setPagination({
    currentPage: response.data.number + 1,
    totalPages: response.data.totalPages,
    totalElements: response.data.totalElements,
    size: response.data.size
  });
};

  const handlePageChange = (newPage) => {
    getJobs(newPage - 1); 
  };

  return (
    <CandidateLayout>
      <div className="col-lg-9">
        <div className="applied-job-area">
          <div className="table-wrapper">
            <div className="table-title-filter">
              <div className="section-title">
                <h5>{t("bookmarkPage.title")} </h5>
              </div>
            </div>
            <table className="eg-table table category-table mb-30">
              <thead>
                <tr>
                  <th>{t("bookmarkPage.jobOfferHeader")}</th>
                  <th>{t("bookmarkPage.deadlineHeader")}</th>
                  <th>{t("bookmarkPage.companyHeader")}</th>
                  <th>{t("bookmarkPage.actionHeader")}</th>
                </tr>
              </thead>
              <tbody>
              {jobList.length > 0 ? (
                  jobList.map((job) => (
                <tr key={job.id} >
                  <td data-label="Job Title">
                    <div className="company-info">
                      <div className="logo">
                      <img src={job.company?.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${job.company?.avatarId}/get` : '/assets/images/company-logo.png'}  alt="" />
                      </div>
                      <div className="company-details">
                        <div className="top">
                          <h6>
                            <Link legacyBehavior  href={`/job-details/${job.id}`}><a>{job.title}</a></Link>
                          </h6>
                          <span>
                            <img
                              src="/assets/images/icon/calender2.svg"
                              alt=""
                            />{" "}
                            {moment(job?.createdAt).format("DD-MM-YYYY")}
                          </span>
                        </div>
                        <ul>
                          <li>
                            {/* <img
                              src="/assets/images/icon/location.svg"
                              alt=""
                            /> */}
                            {/* {job?.location ? `${job.location.name}, ${job.location.country?.label || ""}` : t("appliedJobPage.unavailableLocation")} */}
                          </li>
                          <li>
                            <img src="/assets/images/icon/arrow2.svg" alt="" />
                            <p>
                              <span className="title">{t("bookmarkPage.salaryLabel")}</span>
                              <span className="time">{job.salary?.label}</span>
                            </p>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </td>
                  <td data-label="Deadline">
                    {moment(job.limitDate).locale("fr").format("DD MMMM, YYYY")}
                  </td>
                  <td data-label="Company">
                    <Link legacyBehavior  href={`/company-details/${job?.company?.id}`}>
                      <a className="company-btn">
                      {job.company?.name}
                      </a>
                    </Link>
                  </td>
                  <td data-label="Action">
                    <Link className="view-btn" legacyBehavior href={`/job-details/${job.id}`}>
                      <button className="eg-btn btn-success">{t("bookmarkPage.applyButton")}</button>
                    </Link>
                  </td>
                </tr>))
                    ) : (
                      <p>{t("bookmarkPage.noJobsAvailable")}</p>
                    )}   
              </tbody>
            </table>
            <div className="pagination-table-info">
              <div className="table-info">
                <span>
                  {pagination.totalElements > 0
                      ? t("bookmarkPage.resultsDisplayed", {
                          start: Math.min(pagination.size, jobList.length),
                          total: pagination.totalElements,
                        })
                      : t("bookmarkPage.noResults")}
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

export default withAuth(Bookmark);
