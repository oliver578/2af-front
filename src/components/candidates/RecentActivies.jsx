import Link from "next/link";
import React from "react";

function RecentActivies() {
  return (
    <div className="single-widget">
      <div className="widget-title">
        <h6>Activité récente:</h6>
      </div>
      <ul className="recent-activitys">
        <li>
          <div className="company-img">
            <img
              src="/assets/images/bg/company-logo/recent-activity-01.png"
              alt=""
            />
          </div>
          <div className="content">
            <h6>
              <Link legacyBehavior href="/blog-details">
                <a>Votre candidature a été acceptée pour 2 postes.</a>
              </Link>
            </h6>
            <span>
              <img src="/assets/images/icon/clock-1.svg" alt="" /> Il y a 7 heures
            </span>
          </div>
        </li>
        <li>
          <div className="company-img">
            <img
              src="/assets/images/bg/company-logo/recent-activity-02.png"
              alt=""
            />
          </div>
          <div className="content">
            <h6>
              <Link legacyBehavior href="/blog-details">
                <a>Il vous reste 1 jour avant l'expiration de votre forfait premium.</a>
              </Link>
            </h6>
            <span>
              <img src="/assets/images/icon/clock-1.svg" alt="" /> Il y a 5 heures
            </span>
          </div>
        </li>
        <li>
          {/* <div className="company-img">
            <img
              src="/assets/images/bg/company-logo/recent-activity-03.png"
              alt=""
            />
          </div>
          <div className="content">
            <h6>
              <Link legacyBehavior href="/blog-details">
                <a>Your Job Posted Published On Position WordPress.</a>
              </Link>
            </h6>
            <span>
              <img src="/assets/images/icon/clock-1.svg" alt="" /> 1 hour ago
            </span>
          </div> */}
        </li>
        {/* <li>
          <div className="company-img">
            <img
              src="/assets/images/bg/company-logo/recent-activity-04.png"
              alt=""
            />
          </div>
          <div className="content">
            <h6>
              <Link legacyBehavior href="/blog-details">
                <a>Your Job Posted Published On Position Frontend Developer.</a>
              </Link>
            </h6>
            <span>
              <img src="/assets/images/icon/clock-1.svg" alt="" /> 1 hour ago
            </span>
          </div>
        </li> */}
      </ul>
    </div>
  );
}

export default RecentActivies;
