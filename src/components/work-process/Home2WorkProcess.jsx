import Link from "next/link";
import { useTranslation } from "react-i18next";

function Home2WorkProcess() {
  const { t } = useTranslation();

  return (
    <div className="home2-working-process mb-120">
      <div className="container">
        <div className="row mb-60">
          <div className="col-12 d-flex justify-content-center">
            <div className="section-title1 text-center">
              <h2>
                {t("home2WorkProcess.title")}
              </h2>
              <p>
                {t("home2WorkProcess.description")}
              </p>
            </div>
          </div>
        </div>
        <div className="row gy-5 justify-content-center">
          <div className="col-lg-3 col-sm-6">
            <div className="working-process-card2">
              <div className="working-process-sl">
                <h4>01</h4>
                <span />
              </div>
              <div className="working-process-content">
                <h5>
                  <Link legacyBehavior href="/register">
                    <a>{t("home2WorkProcess.step1Title")}</a>
                  </Link>
                </h5>
                <p>{t("home2WorkProcess.step1Description")}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="working-process-card2">
              <div className="working-process-sl">
                <h4>02</h4>
                <span />
              </div>
              <div className="working-process-content">
                <h5>
                  <Link legacyBehavior href="/edit-profile">
                    <a>{t("home2WorkProcess.step2Title")}</a>
                  </Link>
                </h5>
                <p>{t("home2WorkProcess.step2Description")}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="working-process-card2">
              <div className="working-process-sl">
                <h4>03</h4>
                <span />
              </div>
              <div className="working-process-content">
                <h5>
                  <Link legacyBehavior href="/job-listing1">
                    <a>{t("home2WorkProcess.step3Title")}</a>
                  </Link>
                </h5>
                <p>{t("home2WorkProcess.step3Description")}</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="working-process-card2">
              <div className="working-process-sl last">
                <h4>04</h4>
                <span />
              </div>
              <div className="working-process-content">
                <h5>
                  <Link legacyBehavior href="/job-listing1">
                    <a>{t("home2WorkProcess.step4Title")}</a>
                  </Link>
                </h5>
                <p>{t("home2WorkProcess.step4Description")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home2WorkProcess;
