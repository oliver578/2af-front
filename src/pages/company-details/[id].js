import Link from "next/link";
import React, { useEffect, useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import Layout from "../../layout/Layout";
import axiosPrivate from "../../auth/AxiosPrivate";
import { useRouter } from "next/router";


function CompanyDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [company, setCompany] = useState({});
  const [jobCounts, setJobCounts] = useState({});
  const [avatar, setAvatar] = useState(null);
  const [cover, setCover] = useState(null);

 useEffect(() => {
  if(id) {
    getCompany();
  }
 }, [id])

  useEffect(() => {
    if (company.avatarId) {
      getAvatar();
    }
    if (company.coverId) {
      getCover();
    }
  }, [company]);

 const getAvatar = async () => {
  try {
    const response = await axiosPrivate.get(
      `documents/${company.avatarId}/get`,
      {
        responseType: 'blob', // 👈 indispensable pour que ce soit un Blob
      }
    );

    if (response.data instanceof Blob) {
      const url = URL.createObjectURL(response.data);
      setAvatar(url);
    }
  } catch (error) {
    console.error('Erreur lors du chargement de l’avatar', error);
  }
};
const getCover = async () => {
  try {
    const response = await axiosPrivate.get(
      `documents/${company.coverId}/get`,
      {
        responseType: 'blob', // 👈 indispensable pour que ce soit un Blob
      }
    );

    if (response.data instanceof Blob) {
      const url = URL.createObjectURL(response.data);
      setCover(url);
    }
  } catch (error) {
    console.error('Erreur lors du chargement de la couverture', error);
  }
}


 const getCompany = async () => {
  const response = await axiosPrivate.get(`companies/${id}/show`);
  setCompany(response.data)
  }

  const [jobList, setJobList] = useState([]);
  useEffect(() => {
    getJobs();
    getJobsCounts();
  }, [])
  
  const getJobs = async () => {
    const response = await axiosPrivate.get('jobs/search', {
      params: {
        page: 0,
        size: 2,
        query: '',
        sortField: 'id',
        sortDirection: 'desc'
      }
    });
    setJobList(response.data.content)
    }

    const getJobsCounts = async () => {
      const companyResponse = await axiosPrivate.get('companies');
      const companies = companyResponse.data;
  
      const counts = {};
      
      for (const company of companies) {
        const jobResponse = await axiosPrivate.get(`jobs/${company.id}/company`);
        counts[company.id] = jobResponse.data.length || 0;
      }
      setJobCounts(counts);
    }




  return (
    <Layout>
      <Breadcrumb pageName="Détails de l'entreprise" pageTitle="Détail" />
      <div className="company-details-area pt-120 mb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="post-thumb">
                <img
                  className="img-fluid"
                  src={cover || "/assets/images/bg/company-cover.jpg"}
                  alt=""
                />
                <div className="company-logo">
                  <img src={avatar || "/assets/images/bg/company-logo.jpg" } alt="" />
                </div>
              </div>
              <div className="company-area">
                <div className="company-info">
                  <h4>{company.name}</h4>
                  <ul>
                    <li>
                      <img src="/assets/images/icon/map-2.svg" alt="" /> {`${company.location?.city || ''}, ${company.location?.country || ''}`}
                    </li>
                  </ul>
                </div>
                <div className="company-contact">
                  <div className="websitet-link">
                    <p>
                      <img src="/assets/images/icon/web-5.svg" alt="" />
                      Lien du site:
                    </p>
                    <a href="#">www.example24.com</a>
                  </div>
                  <div className="social-area">
                    <p>
                      <img src="/assets/images/icon/share-icon.svg" alt="" />
                      Nous suivre:
                    </p>
                    <ul>
                      <li>
                        <a href="https://www.facebook.com/">
                          <i className="bx bxl-facebook" />
                        </a>
                      </li>
                      <li>
                        <a href="https://twitter.com/">
                          <i className="bx bxl-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="https://www.linkedin.com/">
                          <i className="bx bxl-linkedin" />
                        </a>
                      </li>
                      <li>
                        <a href="https://www.instagram.com/">
                          <i className="bx bxl-instagram" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-8">
                  <div className="company-details-content">
                    <h5>A propos de l'entreprise</h5>
                    <p>
                      {company.description}
                    </p>
                    <br />
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="company-dt-sb mb-60">
                    <div className="company-overview-area mb-50">
                      <h5>Présentation de l'entreprise</h5>
                      <ul>
                        <li>
                          <span>Nom de l'entreprise:</span> {company.name}
                        </li>
                        <li>
                          <span>Localisation:</span> {`${company.location?.city}, ${company.location?.country}`}
                        </li>
                        <li>
                        <span>Membres depuis: </span> 
                        {new Date(company.createdAt).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}.
                        </li>
                        <li>
                          <span>Nombre d'employés:</span> 40 Personnes.
                        </li>
                        <li>
                          <span>Dernier emploi publié le:</span> 06 Janvier, 2025.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <h4>Dernières offres:</h4>
              </div>
             
                {jobList.map((job) => (
              <div className="col-lg-12 mb-30">
                <div className="job-listing-card">
                  <div className="job-top">
                    <div className="job-list-content">
                      <div className="company-area">
                        <div className="logo">
                          <img
                            src={avatar || "/assets/images/bg/company-logo.jpg"}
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
                            <p>
                              <Link legacyBehavior href="/company-details">
                                <a>{job.company?.name}</a>
                              </Link>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="job-discription">
                        <ul>
                          <li>
                            <p>
                              <span className="title">Localisation:</span> {`${job.location?.city}, ${job.location?.country}`}
                            </p>
                          </li>
                          <li>
                            <p>
                              <span className="title">Salaire:</span> $20K-$50K /{" "}
                              <span className="time">Par Mois</span>
                            </p>
                          </li>
                        </ul>
                        <ul>
                          <li>
                            <p>
                              <span className="title">Experience:</span>{job.experiences?.label} 5Ans
                            </p>
                          </li>
                          <li>
                            <p>
                              <span className="title">Date de publication:</span> {job.publishedAt}
                            </p>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="bookmark">
                      <i className="bi bi-bookmark-fill" />
                    </div>
                  </div>
                  <div className="job-type-apply">
                    <p>
                      <img src="/assets/images/icon/company-4.svg" alt="" /> Job
                      Applied: <span> 06 Person</span>
                    </p>
                    <div className="apply-btn">
                      <Link legacyBehavior href="/job-details">
                        <a>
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
              </div>))}   
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default CompanyDetails;
