
import Link from "next/link";
import React, { useEffect, useState } from "react";
import axiosPublic from "../../auth/AxiosPublic";
import { useTranslation } from "react-i18next";


function Home2Feature() {
  const { t } = useTranslation();

  return (
    <>
      <div className="home2-talent-area mb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="talent-wrap">
                <div className="talent-content">
                  <h4>
                    {t("home2Feature.title")}
                  </h4>
                  <p>{t("home2Feature.description")}</p>
                </div>
                <div className="talent-img">
                  <img
                    className="img-fluid"
                    src="/assets/images/bg/home-talent-img.png"
                    alt=""
                  />
                </div>
                <div className="find-btn">
                  <Link legacyBehavior href="/job-listing1">
                    <a className="primry-btn-2 lg-btn">{t("home2Feature.searchNow")}</a>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home2Feature;
