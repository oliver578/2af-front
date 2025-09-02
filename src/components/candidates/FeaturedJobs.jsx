import axiosPrivate from "../../auth/AxiosPrivate";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";


import SwiperCore, { Autoplay, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
SwiperCore.use([Navigation, Autoplay]);

function FeaturedJobs() {
  const [jobList, setJobList] = useState([]);

  useEffect(() => {
    getJobs();
  }, [])
  
  const getJobs = async () => {
    const response = await axiosPrivate.get('jobs');
  setJobList(response.data)
  }

  const slider = useMemo(() => {
    return {
      slidesPerView: "auto",
      spaceBetween: 20,
      loop: true,
      speed: 1500,
      autoplay: {
        delay: 2000,
      },
      navigation: {
        nextEl: ".next-3",
        prevEl: ".prev-3",
      },
      breakpoints: {
        280: {
          slidesPerView: 1,
          spaceBetween: 30,
        },
        480: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 1.2,
        },
        992: {
          slidesPerView: 1.5,
        },
        1200: {
          slidesPerView: 2,
        },
        1400: {
          slidesPerView: 2.5,
        },
        1600: {
          slidesPerView: 2.5,
        },
      },
    };
  }, []);
  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="featured-jobs-area">
          <div className="section-title">
            <h4>Offres mis avant:</h4>
          </div>
        </div>
      </div>
      <Swiper {...slider} className="swiper feature-slider2">
        <div className="swiper-wrapper">
        {jobList.length > 0 ? (
          jobList.map((job) => (
          <SwiperSlide key={job.id} className="swiper-slide">
            <div className="feature-card2">
              <div className="company-area">
                <span />
                <div className="logo">
                  <img
                    src="/assets/images/bg/company-logo/company-04.png"
                    alt=""
                  />
                </div>
                <div className="company-details">
                  <div className="name-location">
                    <h5>
                      <Link legacyBehavior href="/job-details">
                        <a>{job.title}</a>
                      </Link>
                    </h5>
                    <ul>
                      <li>
                        <Link legacyBehavior href="/company-details">
                          <a>{job.company?.name}</a>
                        </Link>
                      </li>
                      <li className="verified">
                        <img src="/assets/images/icon/verified.svg" alt="" />{" "}
                        Entreprise validé
                      </li>
                    </ul>
                  </div>
                  <div className="bookmark">
                    <i className="bi bi-bookmark-fill" />
                  </div>
                </div>
              </div>
              <div className="job-discription">
                <ul className="one">
                  <li>
                    <p>
                      <span className="title">Localisation:</span> {`${job.location?.city}, ${job.location?.country}`}
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="title">Salary:</span> $50K-$60K /{" "}
                      <span className="time">Par Heure</span>
                    </p>
                  </li>
                </ul>
                <ul>
                  <li>
                    <p>
                      <span className="title">Experience:</span> {job.experiences?.label} 2-3Ans
                    </p>
                  </li>
                  <li>
                    <p>
                      <span className="title">Date limite:</span>
                      <span className="time"> {job.limitDate} 22/02/2025</span>
                    </p>
                  </li>
                </ul>
              </div>
              <div className="job-type-apply">
                <div className="apply-btn">
                  <Link legacyBehavior href="/job-details">
                    <a>
                      {" "}
                      <span>
                        <img
                          src="/assets/images/icon/apply-ellipse.svg"
                          alt=""
                        />
                      </span>
                      Postuler maintenant
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>))
            ) : (
              <p>Aucune compagnie disponible.</p>
            )} 
        </div>
      </Swiper>
    </div>
  );
}

export default FeaturedJobs;
