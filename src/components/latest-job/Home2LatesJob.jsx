import Link from "next/link";
import React, { useEffect, useState } from "react";

import moment from "moment";
import "moment/locale/fr"; 
import axiosPublic from "../../auth/AxiosPublic";
import { useTranslation } from "react-i18next";

function Home2LatesJob() {
  const { t } = useTranslation();
  const [jobList, setJobList] = useState([]);

  useEffect(() => {
    getJobs();
  }, []);

  const getJobs = async () => {
    const response = await axiosPublic.get('jobs/public/search', {
      params: {
        page: 0,
        size: 9,
        query: '',
        sortField: 'id',
        sortDirection: 'desc'
      }
    });
    setJobList(response.data.content);
  };

  return (
    <div className="home2-job-list-area mb-120">
      <div className="container">
        <div className="row mb-60">
          <div className="col-12 d-flex flex-wrap align-items-end justify-content-md-between justify-content-start gap-3">
            <div className="section-title1">
              <h2>
                {t("home2LatestJob.title")}
              </h2>
              <p>
                {t("home2LatestJob.description")}
              </p>
            </div>
            <div className="explore-btn">
              <Link legacyBehavior href="/job-listing1">
                <a>
                  {t("home2LatestJob.moreOffers")}
                  <span>
                    <img src="/assets/images/icon/explore-elliose.svg" alt="" />
                  </span>
                </a>
              </Link>
            </div>
          </div>
        </div>
        <div className="row g-4">
          {jobList.map((job) => (
            <div key={job.id} className="col-xl-4 col-lg-6">   
              <div className="job-list-card">
                <div className="urgent-batch">
                  <span>{t("home2LatestJob.urgent")}</span>
                </div>
                <div className="company-area">
                  <div className="logo">
                    <img src={job.company?.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${job.company?.avatarId}/get` : '/assets/images/company-logo.png'}  alt="" />
                  </div>
                  <div className="company-details">
                    <div className="name-location">
                      <h5>
                        <Link legacyBehavior href={`/job-details/${job.id}`}>
                          <a>{job.title}</a>
                        </Link>
                      </h5>
                      <p>
                        <Link legacyBehavior href={`/company-details/${job.company?.id}`}>
                          <a>{job.company?.name}</a>
                        </Link>
                      </p>
                    </div>
                    <div className="bookmark">
                      <i className="bi bi-bookmark" />
                    </div>
                  </div>
                </div>
                <div className="job-discription">
                  <ul>
                    <li>
                      <p>
                        <span className="title">{t("home2LatestJob.salary")}</span>{job.salary.label}
                      </p>
                    </li>
                    <li>
                      <p>
                        <span className="title">{t("home2LatestJob.deadline")}</span>
                        <span className="time">
                          {moment(job.limitDate).locale("fr").format("DD MMMM, YYYY")}
                        </span>
                      </p>
                    </li>
                  </ul>
                </div>
                <div className="job-type-apply">
                  <div className="apply-btn">
                    <Link legacyBehavior href={`/job-details/${job.id}`}>
                      <a>
                        <span>
                          <img src="/assets/images/icon/apply-ellipse.svg" alt="" />
                        </span>                       
                          {t("home2LatestJob.applyNow")}
                      </a>
                    </Link>
                  </div>
                </div>
              </div>  
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home2LatesJob;
