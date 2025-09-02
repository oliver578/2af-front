import axiosPrivate from "../../auth/AxiosPrivate";
import React, { useEffect, useState } from "react";


function CompanyListSidebar() {
  const [sectorList, setSectorList] = useState([]);

  useEffect(() => {
    getSectors();
  }, [])
  
  const getSectors = async () => {
    const response = await axiosPrivate.get('sectors');
  setSectorList(response.data)
  }


  
  return (
    <div className="col-lg-4">
      <div className="job-sidebar">
        <div className="job-widget style-1 mb-20">
          <div className="check-box-item">
            <h5 className="job-widget-title">Secteurs d'emploi</h5>
            <div className="checkbox-container">
              <ul>
              {sectorList.map(s => <li>
                <label className="containerss">
                  <input type="checkbox" />
                  <span className="checkmark" />
                  <span className="text">{s.label}</span>
                  <span className="qty">(80)</span>
                </label>
              </li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="job-widget mb-20">
          <div className="check-box-item">
            <h5 className="job-widget-title">Disponibilités</h5>
              <div className="checkbox-container">
                        <ul>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Plein temps</span>
                              <span className="qty">(30)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Freelance</span>
                              <span className="qty">(10)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Temps partiel</span>
                              <span className="qty">(100)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">TéléTravail</span>
                              <span className="qty">(60)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Temporairement</span>
                              <span className="qty">(40)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Stage</span>
                              <span className="qty">(30)</span>
                            </label>
                          </li>
                        </ul>
              </div>
          </div>
        </div>
        <div className="job-widget mb-20">
          <div className="check-box-item">
            <h5 className="job-widget-title">Niveau d'experiences</h5>
            <div className="checkbox-container">
              <ul>
                <li>
                  <label className="containerss">
                    <input type="checkbox" />
                    <span className="checkmark" />
                    <span className="text">Niveau d'entrée</span>
                    <span className="qty">(30)</span>
                  </label>
                </li>
                <li>
                  <label className="containerss">
                    <input type="checkbox" />
                    <span className="checkmark" />
                    <span className="text">Intermédiaire</span>
                    <span className="qty">(10)</span>
                  </label>
                </li>
                <li>
                  <label className="containerss">
                    <input type="checkbox" />
                    <span className="checkmark" />
                    <span className="text">Superieur</span>
                    <span className="qty">(100)</span>
                  </label>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="job-widget mb-20">
          <div className="check-box-item">
                      <h5 className="job-widget-title">Date de publication</h5>
                      <div className="checkbox-container">
                        <ul>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Aujourd'hui</span>
                              <span className="qty">(80)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Semaine</span>
                              <span className="qty">(100)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Mois</span>
                              <span className="qty">(100)</span>
                            </label>
                          </li>
                          <li>
                            <label className="containerss">
                              <input type="checkbox" />
                              <span className="checkmark" />
                              <span className="text">Une année</span>
                              <span className="qty">(130)</span>
                            </label>
                          </li>
                        </ul>
                      </div>
          </div>
        </div>
        <div className="job-widget-btn">
          <a className="primry-btn-2 lg-btn text-center" href="/job-listing1">
            Offres d'emploi
          </a>
        </div>
      </div>
    </div>
  );
}

export default CompanyListSidebar;
