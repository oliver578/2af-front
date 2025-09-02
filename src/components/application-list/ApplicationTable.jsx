import React, { useEffect, useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import axiosPrivate from '../../auth/AxiosPrivate';
import moment from "moment";
import "moment/locale/fr"; 

const ApplicationTable = ({applications}) => {
  return (
    <table className="eg-table table category-table mb-0">
      <thead>
        <tr>
          <th>Information du candidat</th>
          <th>Résumé de carrière</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {applications.length > 0 ? (
          applications.map((app) => (
            <tr key={app.id}>
              <td data-label="Candidate Name">
                <div className="employee-info">
                  <div className="employee-img">
                  <img src={app.candidate.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${app.candidate?.avatarId}/get` : '/assets/images/avatar.png'}  alt="" />
                  </div>
                  <div className="employee-content">
                    <button
                      type="button"
                      className="btn btn-primary"
                      data-bs-toggle="modal"
                      data-bs-target={`#modal-${app.id}`} // Utiliser un ID unique pour chaque modal
                    >
                      {app.candidate.firstname} {app.candidate.lastname}
                    </button>
                    
                    <div
                      className="modal fade"
                      id={`modal-${app.id}`} // Utiliser un ID unique pour chaque modal
                      tabIndex={-1}
                      aria-labelledby={`modal-label-${app.id}`}
                      aria-hidden="true"
                    >
                      {/* Contenu du modal reste le même */}
                      {/* <div className="modal-dialog">
                        <div className="modal-content">
                          <div className="modal-header">
                            <div className="button-groups">
                              <ul>
                                <li>
                                  <button className="primary-bg">
                                    <img src="/assets/images/icon/pdf2.svg" alt="" /> Télécharger en PDF
                                  </button>
                                  <button>
                                    <img src="/assets/images/icon/sélectionner2.svg" alt="" /> Sélectionner
                                  </button>
                                  <button className="red-bg">
                                    <img src="/assets/images/icon/reject2.svg" alt="" /> Rejétés
                                  </button>
                                </li>
                              </ul>
                            </div>
                            <button
                              type="button"
                              className="btn-close"
                              data-bs-dismiss="modal"
                              aria-label="Close"
                            />
                          </div>
                          <div className="modal-body">
                            <div className="row justify-content-center">
                              <div className="col-lg-12">
                                <div className="resume-area">
                                  <div className="row g-4 mb-40">
                                    <div className="col-lg-6">
                                      <div className="author-area">
                                        <div className="author-img">
                                          <img src="/assets/images/bg/resume-author.png" alt="" />
                                        </div>
                                        <div className="name-degination">
                                          <h4>{app.candidate.firstname} {app.candidate.lastname}</h4>
                                          <span>{app.position || "UI/UX Engineer"}</span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="col-lg-6">
                                      <div className="contact-area">
                                        <h4>Contact Info</h4>
                                        <ul>
                                          <li>
                                            Téléphone:
                                            <a href="#">
                                              {app.candidate.phone || "+880-177 443 5455"} <span>
                                                <img src="/assets/images/icon/phone-5.svg" alt="" />
                                              </span>
                                            </a>
                                          </li>
                                          <li>
                                            Email:
                                            <a href="#">
                                              {app.candidate.email || "info@example.com"} <span>
                                                <img src="/assets/images/icon/envlop-5.svg" alt="" />
                                              </span>
                                            </a>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="modal-footer">
                            <div className="button-groups">
                              <ul>
                                <li>
                                  <button className="primary-bg">
                                    <img src="/assets/images/icon/pdf2.svg" alt="" /> Télécharger en PDF
                                  </button>
                                  <button>
                                    <img src="/assets/images/icon/sélectionner2.svg" alt="" /> Sélectionner
                                  </button>
                                  <button className="red-bg">
                                    <img src="/assets/images/icon/reject2.svg" alt="" /> Rejéter
                                  </button>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>
                    <span>
                      <img src="/assets/images/icon/phone-5.svg" alt="" />
                      Téléphone: {app.candidate.phone || "Pas de numero pour l'instant"}
                    </span> 
                    <span>
                      <img src="/assets/images/icon/envlop-5.svg" alt="" />
                      Email: {app.candidate.email || "Pas d'email pour l'instant"}
                    </span>   
                    <p>
                      <span> A postulé le :</span> {moment(app.appliedAt).locale("fr").format("DD MMMM, YYYY")}
                    </p>
                  </div>
                </div>
              </td>
              <td data-label="Carrer Summary">
                <div className="carrer-summary">
                  <h6>
                    {app.candidate?.profession || "Pas de proffession pour ce candidat"} 
                  </h6>
                  <span>({app.candidate?.currentJob || "Aucun poste occupé"})</span>
                  <ul>
                    <li>
                      <span>Experience:</span> {app.candidate?.experience?.experienceYear || "2 Ans"}
                    </li>
                    <li>
                      <span>Niveau:</span> {app.candidate?.level.label || "2 Ans"}
                    </li>
                  </ul>
                </div>
              </td>
              <td data-label="Actions">
                <div className="action-btn-group">
                  <ul>
                    <li>
                      <button>
                        <img src="/assets/images/icon/shortlist-icon.svg" alt="" /> Sélectionner
                      </button>
                    </li>
                    <li>
                      <button className="reject">
                        <img src="/assets/images/icon/rejected-icon.svg" alt="" /> Rejeter
                      </button>
                    </li>
                  </ul>
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3" className="text-center">
              <p>Aucune candidature liée à vos offres.</p>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default ApplicationTable;