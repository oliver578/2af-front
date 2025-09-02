import React, { useEffect, useState } from "react";

import Breadcrumb from "../../components/common/Breadcrumb";
import CompanyGallary from "../../components/jobDetails/CompanyGallary";
import RelatedJobs from "../../components/jobDetails/RelatedJobs";
import Layout from "../../layout/Layout";
import { useRouter } from "next/router";
import axiosPrivate from "../../auth/AxiosPrivate";
import moment from "moment";
import "moment/locale/fr";
import axiosPublic from "../../auth/AxiosPublic";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../auth/AuthContext";
import { toast } from "react-toastify";
import Link from "next/link";

function jobDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [job, setJob] = useState({});
  const [applied, setApplied] = useState(false);
  const [skills, setSkills] = useState([]);
  const { t } = useTranslation()
  const { connectedUser } = useAuth()


  useEffect(() => {
    if (id) {
      getJob();
      if (connectedUser) getApplication()
    }
  }, [id, connectedUser])

  const getJob = async () => {
    const response = await axiosPublic.get(`jobs/${id}/show`);
    setJob(response.data)
    setSkills(response.data.skills.split(","))
  }

  const getApplication = async () => {
    const response = await axiosPrivate.get(`applications/${id}/applied`);
    setApplied(!!response.data)
  }

  const apply = async () => {
    if (!connectedUser) {
      router.push("/login");
      return;
    }

    try {
      const response = await axiosPrivate.post(`applications`, {}, {
        params: {
          jobId: job.id,
          candidateId: connectedUser?.id
        }
      });

      if (response.status === 200) {
        router.push("/candidates-dashboard/dashboard/");
      } else {
        toast.error("Erreur !");
      }
    } catch (error) {
      toast.error('Erreur !');
    }
  };

  return (
    <Layout>
      <Breadcrumb pageName="Détails de l'emploi" pageTitle="Détail" />


      <div className="container py-5">
        <div className="row g-5 m-3 bg-white">
          {/* Colonne gauche : Description et titre */}
          <div className="col-lg-12">
            <div className="d-flex justify-content-between align-items-start mb-4">
              {/* Partie gauche : logo + infos entreprise */}
              <div className="d-flex">
                <img
                  src={
                    job.company?.avatarId
                      ? `${process.env.NEXT_PUBLIC_API_URL}documents/${job.company?.avatarId}/get`
                      : "/assets/images/company-logo.png"
                  }
                  alt="Logo entreprise"
                  className="me-3 rounded"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <div>
                  <h4 className="mb-1">{job.title}</h4>
                  <p className="mb-0">
                    <Link href={`/company-details/${job.company?.id}`}>
                      {job.company?.name}
                    </Link>
                  </p>
                </div>
              </div>

              {/* Partie droite : bouton ou badge */}
              <div>
                {applied ? (
                  <span className="badge bg-success fs-6">
                    {t("jobListing1.alreadyApplied")}
                  </span>
                ) : (
                  <button className="btn btn-primary" onClick={() => apply()}>
                    {t("apply")}
                  </button>
                )}
              </div>
            </div>

            <div>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <ul className="list-group">
                    <li className="list-group-item d-flex">
                      <i className="fas fa-user me-2 text-secondary"></i>
                      <strong className="me-2">Postes vacants:</strong> {job.postNumber}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-briefcase me-2 text-secondary"></i>
                      <strong className="me-2">Expérience requise:</strong> {job.experienceYear} ans
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-user-tie me-2 text-secondary"></i>
                      <strong className="me-2">Profession:</strong> {job.profession}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-industry me-2 text-secondary"></i>
                      <strong className="me-2">Secteur d'emploi:</strong> {job.sector?.label}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-map-marker-alt me-2 text-secondary"></i>
                      <strong className="me-2">Localité:</strong> {job.location?.name}
                    </li>
                  </ul>
                </div>
                <div className="col-md-6 mb-3">

                  <ul className="list-group">
                    <li className="list-group-item d-flex">
                      <i className="fas fa-cogs me-2 text-secondary"></i>
                      <strong className="me-2">Compétences:</strong>
                      {skills.map((skill, index) =>
                                      <span className="mx-1">
                                        <i key={index} className="badge bg-primary">{skill}</i>
                                        </span>
                                      )}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-calendar-alt me-2 text-secondary"></i>
                      <strong className="me-2">Disponibilité:</strong> {job.availability?.label}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-file-contract me-2 text-secondary"></i>
                      <strong className="me-2">Type de contrat:</strong> {job.contractType?.label}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-dollar-sign me-2 text-secondary"></i>
                      <strong className="me-2">Salaire:</strong> {job.salary?.label}
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-hourglass-end me-2 text-secondary"></i>
                      <strong className="me-2">Date limite:</strong> {moment(job.limitDate).locale("fr").format("DD MMMM, YYYY")}
                    </li>
                  </ul>
                </div>
              </div>
              <hr/>
              <h4>Aperçu</h4>
              <div
          className="mt-2"
          dangerouslySetInnerHTML={{ __html: job.description }}
        />
            </div>
          </div>
        </div>
      </div>


    </Layout>
  );
}

export default jobDetails;