import React from "react";
import ContactForm from "./ContactForm";
import { useTranslation } from "react-i18next";

function ContactPageContent() {
  const { t } = useTranslation(); // Utilisation de i18n pour la traduction

  return (
    <>
      <div>
        <div className="office-location-area pt-120 mb-120">
          <div className="container">
            <div className="row mb-120">
              <div className="col-lg-12 mb-70">
                <div className="office-location">
                  <div className="office-categoty">
                    <div className="single-category d-lg-block d-none">
                      <h5>{t("mainOffice")}</h5> 
                      <span className="first" />
                      <p />
                    </div>
                    <div className="single-category d-lg-block d-none">
                      <h5>{t("office1")}</h5> {/* Traduction */}
                      <span />
                      <p />
                    </div>
                    <div className="single-category d-lg-block d-none">
                      <h5>{t("office2")}</h5> {/* Traduction */}
                      <span />
                      <p />
                    </div>
                  </div>
                  <div className="row g-lg-4 gy-5">
                    <div className="col-lg-4">
                      <div className="single-category d-lg-none d-flex justify-content-center">
                        <h5>{t("mainOfficeMobile")}</h5> {/* Traduction mobile */}
                      </div>
                      <div className="single-location">
                        <h5>{t("quebec")}</h5> {/* Traduction */}
                        <ul>
                          <li>
                            <div className="icon">
                              <img
                                src="/assets/images/icon/phone-5.svg"
                                alt=""
                              />
                            </div>
                            <a href="tel:+8801873468987">+1-418 123 4567</a>
                          </li>
                          <li>
                            <div className="icon">
                              <img
                                src="/assets/images/icon/location.svg"
                                alt=""
                              />
                            </div>
                            <a>{t("address1")}</a> {/* Traduction */}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="single-category d-lg-none  d-flex justify-content-center">
                        <h5>{t("office1Mobile")}</h5> {/* Traduction mobile */}
                      </div>
                      <div className="single-location">
                        <h5>{t("montreal")}</h5> {/* Traduction */}
                        <ul>
                          <li>
                            <div className="icon">
                              <img
                                src="/assets/images/icon/phone-5.svg"
                                alt=""
                              />
                            </div>
                            <a href="tel:+9811873468987">+1-514 987 6543</a>
                          </li>
                          <li>
                            <div className="icon">
                              <img
                                src="/assets/images/icon/location.svg"
                                alt=""
                              />
                            </div>
                            <a>{t("address2")}</a> {/* Traduction */}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="single-category d-lg-none d-flex justify-content-center">
                        <h5>{t("office2Mobile")}</h5> {/* Traduction mobile */}
                      </div>
                      <div className="single-location">
                        <h5>{t("dakar")}</h5> {/* Traduction */}
                        <ul>
                          <li>
                            <div className="icon">
                              <img
                                src="/assets/images/icon/phone-5.svg"
                                alt=""
                              />
                            </div>
                            <a href="tel:+998737346898">+221-33 134 3229</a>
                          </li>
                          <li>
                            <div className="icon">
                              <img
                                src="/assets/images/icon/location.svg"
                                alt=""
                              />
                            </div>
                            <a>{t("address3")}</a> {/* Traduction */}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="office-location-map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.564763018799!2d90.36349791490355!3d23.834071191491947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c14c8682a473%3A0xa6c74743d52adb88!2sEgens%20Lab!5e0!3m2!1sen!2sbd!4v1675482960370!5m2!1sen!2sbd"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-support-area mb-120">
          <div className="container">
            <div className="row g-lg-4 gy-5">
              <div className="col-lg-6">
                <div className="contect-content">
                  <h4>{t("needHelp")}</h4> {/* Traduction */}
                  <p>{t("helpDescription")}</p> {/* Traduction */}
                  <div className="support">
                    <div className="icon">
                      <img
                        src="/assets/images/icon/footer-support-icon.svg"
                        alt=""
                      />
                    </div>
                    <div className="content">
                      <h5>{t("phone")}</h5> {/* Traduction */}
                      <a href="tel:+099-03573983465">+099-035 7398 3465</a>
                    </div>
                  </div>
                  <div className="service-available">
                    <span>{t("note")}</span> {/* Traduction */}
                    <p>{t("serviceAvailable")}</p> {/* Traduction */}
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactPageContent;
