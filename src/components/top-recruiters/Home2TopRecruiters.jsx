
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import Slider from "react-slick";
import axiosPrivate from "../../auth/AxiosPrivate";


function Home2TopRecruiters() {
  const [companieList, setCompanieList] = useState([]);

  useEffect(() => {
    getCompanies();
  }, [])
  
  const getCompanies = async () => {
    const response = await axiosPrivate.get('companies');
  setCompanieList(response.data)
  }


  const slickSide = useMemo(() => {
    return {
      rows: 2,
      dots: false,
      arrows: true,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 1500,
      speed: 2000,
      slidesToShow: 3,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1750,
          settings: {
            slidesToShow: 3,
          },
        },
        {
          breakpoint: 1400,
          settings: {
            slidesToShow: 3,
          },
        },
        {
          breakpoint: 1100,
          settings: {
            // arrows: false,
            slidesToShow: 2,
          },
        },
        {
          breakpoint: 768,
          settings: {
            arrows: false,
            slidesToShow: 1,
          },
        },
        {
          breakpoint: 576,
          settings: {
            arrows: false,
            slidesToShow: 1,
          },
        },
        {
          breakpoint: 480,
          settings: {
            arrows: false,
            slidesToShow: 1,
          },
        },
        {
          breakpoint: 350,
          settings: {
            arrows: false,
            slidesToShow: 1,
          },
        },
      ],
    };
  }, []);
  return (
    <div className="home2-recruiters-area mb-120">
      <div className="container">
        <div className="row mb-60">
          <div className="col-12 d-flex flex-wrap align-items-end justify-content-md-between justify-content-start gap-3">
            <div className="section-title1">
              <h2>
                Recruteurs de <span>Top Niveau</span>
              </h2>
              <p>
              Choisissez l'emploi de vos rêves parmi les opportunités tendance &amp; et construisez un avenir professionnel prometteur.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="slick-wrapper">
            <Slider {...slickSide} id="slick1">
            {companieList.length > 0 ? (
               companieList.map((company) => (
              <div key={company.id} className="slide-item">           
                <div  className="recruters-card">
                  <div className="company-area">
                    <div className="logo">
                      <img
                        src="/assets/images/bg/company-logo/company-01.png"
                        alt=""
                      />
                    </div>
                    <div className="name-location">
                      <h5>
                        <Link legacyBehavior href="/company-listing1">
                          <a>{company.name}</a>
                        </Link>
                      </h5>
                      <p>
                        <img src="/assets/images/icon/location.svg" alt="" />
                        {`${company.location?.city || ''}, ${company.location?.country || ''}`}
                      </p>
                    </div>
                  </div>
                  <div className="job-details-vacancies">
                    <div className="vacancies">
                      <p>
                        Offres disponible: <span>{company.jobCount || 0}</span>
                      </p>
                    </div>
                    <div className="apply-btn">
                      <Link legacyBehavior href={`/company-details/${company.id}`}>
                        <a>
                          {" "}
                          <span>
                            <img
                              src="/assets/images/icon/apply-ellipse.svg"
                              alt=""
                            />
                          </span>
                         Détails
                        </a>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>))
                ) : (
                  <p>Aucune compagnie disponible.</p>
                )} 
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home2TopRecruiters;
