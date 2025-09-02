
import Link from "next/link";
import React, { useEffect, useState } from "react";
import SectorBox from "./SectorBox";
import axiosPrivate from "../../auth/AxiosPrivate";
import axiosPublic from "../../auth/AxiosPublic";
import { useTranslation } from "react-i18next";


function Home2Category() {
  const { t } = useTranslation();
  const [sectorJobCounts, setSectorJobCounts] = useState([]);

useEffect(() => {
  getSectorJobsCounts();
}, [])

const getSectorJobsCounts = async () => {
  const response = await axiosPublic.get('sectors/job-count');
  setSectorJobCounts(response.data);
}


  return (
    <div className="home2-category-area mb-120">
      <div className="container">
        <div className="row mb-60">
          <div className="col-12 d-flex justify-content-center gap-3">
            <div className="section-title1 text-center">
              <h2>
                {t("home2Category.title")}
              </h2>
              <p>
                {t("home2Category.description")}
              </p>
            </div>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
        {sectorJobCounts.map((s, index) => (
            <SectorBox key={index} sector={s} />
          ))}
          <div className="col-lg-12 d-flex justify-content-center pt-3">
            <div className="explore-btn">
              <Link legacyBehavior href="/category">
                <a>
                  {t("home2Category.moreOffers")}
                  <span>
                    <img src="/assets/images/icon/explore-elliose.svg" alt="" />
                  </span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home2Category;
