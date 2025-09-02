import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import Layout from "../layout/Layout";
import moment from "moment";
import "moment/locale/fr";
import axiosPublic from "../auth/AxiosPublic";
import { useTranslation } from "react-i18next";
import PaginatedPage from "../components/pagination/PaginatedPage";

function JobListing1() {
  const { t } = useTranslation();

  const router = useRouter();
  const [jobList, setJobList] = useState([]);
  const [sectorsList, setSectorsList] = useState([]);
  const [salariesList, setSalariesList] = useState([]);
  const [availabilitiesList, setAvailabilitiesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(null);
  const [locationQuery, setLocationQuery] = useState(null);
  const [selectedSector, setSelectedSector] = useState(null);
  const [selectedAvailability, setSelectedAvailability] = useState(null);
  const [selectedSalary, setSelectedSalary] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // Changé de 0 à 1 pour la cohérence avec le composant de pagination
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  
  // Configuration d'affichage
  const itemsPerPage = 7;

  const { query, sector } = router.query;

  console.log(router.query)

  useEffect(() => {
    setSelectedSector(sector)
    setSearchQuery(query)
    setLocationQuery(query)
  }, [sector, query]);

  useEffect(() => {
    getSectors();
    getSalaries();
    getAvailabilities();
  }, []);

  // useEffet pour filtrer les jobs aux changements des filtres
  useEffect(() => {
    getJobs();
  }, [selectedSector, selectedAvailability, selectedSalary, searchQuery, locationQuery, currentPage]);


  const getJobs = async () => {
    setLoading(true);
    try {
      const response = await axiosPublic.get(`jobs/filter`, {
        params: {
          page: currentPage - 1, // Ajuster pour l'API qui commence à 0
          size: itemsPerPage,
          query: searchQuery,
          sortField: 'id',
          sortDirection: 'desc',
          location: locationQuery,
          sectorId: selectedSector,
          availabilityId: selectedAvailability,
          salaryId: selectedSalary
        }
      });

      console.log("API response:", response.data.totalElements);

      setJobList(response.data.content || []);
      setTotalItems(response.data.totalElements || 0);
      setTotalPages(response.data.totalPages || 0);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setJobList([]);
      setTotalItems(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const getSectors = async () => {
    try {
      const response = await axiosPublic.get('sectors');
      setSectorsList(response.data || []);
    } catch (error) {
      console.error("Error fetching sectors:", error);
      setSectorsList([]);
    }
  };

  const getSalaries = async () => {
    try {
      const response = await axiosPublic.get('salaries');
      setSalariesList(response.data || []);
    } catch (error) {
      console.error("Error fetching salaries:", error);
      setSalariesList([]);
    }
  };

  const getAvailabilities = async () => {
    try {
      const response = await axiosPublic.get('availabilities');
      setAvailabilitiesList(response.data || []);
    } catch (error) {
      console.error("Error fetching availabilities:", error);
      setAvailabilitiesList([]);
    }
  };

  // Gestionnaires d'événements pour les filtres
  const handleSectorChange = (sectorId) => {
    setSelectedSector(prev => prev === sectorId ? null : sectorId);
    setCurrentPage(1); // Réinitialiser à la première page lors du changement de filtre
  };

  const handleAvailabilityChange = (availabilityId) => {
    setSelectedAvailability(prev => prev === availabilityId ? null : availabilityId);
    setCurrentPage(1);
  };

  const handleSalaryChange = (salaryId) => {
    setSelectedSalary(prev => prev === salaryId ? null : salaryId);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  useEffect(() => {
    document.body.className = router.pathname === "/job-listing1" ? "bg-wight" : "";
  }, [router.pathname]);


  // Réinitialise tous les filtres
  const resetAllFilters = () => {
    setSelectedSector(null);
    setSelectedAvailability(null);
    setSelectedSalary(null);
    setSearchQuery("");
    setCurrentPage(1);

    // Mise à jour de l'URL
    router.push("/job-listing1", undefined, { shallow: true });
  };

  return (
    <Layout>
      <Breadcrumb pageName={t("jobListing1.pageName")} pageTitle={t("jobListing1.pageTitle")} />
      <div className="job-listing-area pt-20 mb-120">
        <div className="container">
          <div className="row g-lg-4 gy-5">
            <div className="col-lg-4">
              <div className="job-sidebar">
                {/* Barre de recherche avec bouton de soumission */}
                <div className="job-widget mb-20">
                  <div className="check-box-item">
                    <h5 className="job-widget-title mb-3">{t("jobListing1.search")}</h5>
                    <form>
                      <div className="search-container">
                        <div className="form-inner">
                          <input
                            type="text"
                            placeholder={t("jobListing1.searchPlaceholder")}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="form-control"
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
                {/* Barre de recherche pour la localité */}
                <div className="job-widget mb-20">
                  <div className="check-box-item">
                    <h5 className="job-widget-title mb-3">{t("jobListing1.location")}</h5>
                    <form>
                      <div className="search-container">
                        <div className="form-inner">
                          <input
                            type="text"
                            placeholder={t("jobListing1.locationPlaceholder")}
                            value={locationQuery}
                            onChange={(e) => setLocationQuery(e.target.value)}
                            className="form-control"
                          />
                        </div>
                      </div>
                    </form>
                  </div>
                </div>



                <div className="job-widget style-1 mb-20">
                  <div className="check-box-item">
                    <h5 className="job-widget-title">{t("jobListing1.jobSectors")}</h5>
                    <div className="salary-container">
                      <ul>
                        {sectorsList.map(s => (
                          <li key={s.id}>
                            <input
                              className="form-check-input"
                              type="radio"
                              id={`sector-${s.id}`}
                              name="sector"
                              checked={selectedSector == s.id}
                              onChange={() => handleSectorChange(s.id)}
                            />
                            <div className="content">
                              <span className="text">{s.label}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="job-widget style-1 mb-20">
                  <div className="check-box-item">
                    <h5 className="job-widget-title">{t("jobListing1.availability")}</h5>
                    <div className="salary-container">
                      <ul>
                        {availabilitiesList.map(a => (
                          <li key={a.id}>
                            <input
                              className="form-check-input"
                              type="radio"
                              id={`availability-${a.id}`}
                              name="availability"
                              checked={selectedAvailability == a.id}
                              onChange={() => handleAvailabilityChange(a.id)}
                            />
                            <div className="content">
                              <span className="text">{a.label}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="job-widget style-1 mb-20">
                  <div className="check-box-item">
                    <h5 className="job-widget-title mb-15">{t("jobListing1.salary")}</h5>
                    <div className="salary-container">
                      <ul>
                        {salariesList.map(sa => (
                          <li key={sa.id}>
                            <input
                              className="form-check-input"
                              type="radio"
                              id={`salary-${sa.id}`}
                              name="salary"
                              checked={selectedSalary == sa.id}
                              onChange={() => handleSalaryChange(sa.id)}
                            />
                            <div className="content">
                              <span className="text">{sa.label}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                {/* Bouton pour réinitialiser les filtres */}
                <div className="job-widget mb-20">
                  <button
                    className="primry-btn-2 lg-btn w-100"
                    onClick={resetAllFilters}
                  >
                    {t("jobListing1.resetFilters")}
                  </button>
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="job-listing-wrrap">
                <div className="row g-4 mb-25">
                  <div className="col-lg-6 d-flex align-items-center">
                    <p className="show-item">
                    {loading ? (
                        t("jobListing1.loadingJobs")
                      ) : (
                        t("jobListing1.jobListCount", {
                          totalItems: totalItems,
                          currentPage: currentPage,
                          totalPages: totalPages,
                          count: totalItems, 
                        })
                      )}
                    </p>
                  </div>
                  {searchQuery && (
                    <div className="col-lg-6">
                      <div className="search-results">
                        <p>{t("jobListing1.searchResultsFor")} <strong>{searchQuery}</strong></p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="row">
                  {loading ? (
                    <div className="col-12 text-center py-5">
                      <p>{t("jobListing1.loadingJobs")}</p>
                    </div>
                  ) : jobList.map(job => <div className="col-lg-12 mb-30" key={job.id}>
                    <div className="job-listing-card">
                      <div className="job-top">
                        <div className="job-list-content">
                          <div className="company-area">
                            <div className="logo">
                            <img src={job.company?.avatarId ? `${process.env.NEXT_PUBLIC_API_URL}documents/${job.company?.avatarId}/get` : '/assets/images/company-logo.png'}  alt="" />
                            </div>
                            <div className="company-details">
                              <div className="name-location">
                                <h5>
                                  <Link legacyBehavior href={`/job-details/${job.id}`}>
                                    <a>{job.title}</a>
                                  </Link>
                                </h5>
                                <p>
                                  <Link
                                    legacyBehavior
                                    href={`/company-details/${job.company?.id}`}
                                  >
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
                                  <span className="title">{t("jobListing1.salaryLabel")} </span>{job.salary?.label}
                                </p>
                              </li>
                              <li>
                                <p>
                                  <span className="title">{t("jobListing1.limitDateLabel")} </span>
                                  <span className="time">
                                    {moment(job.limitDate).locale("fr").format("DD MMMM, YYYY")}
                                  </span>
                                </p>
                              </li>
                              <li>
                                <p>
                                  <span className="title">{t("jobListing1.locationLabel")}</span>{job.location}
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
                        <div className="job-type">
                          <span className="light-blue">{job.availability?.label}</span>
                        </div>
                        <div className="apply-btn">
                          <Link legacyBehavior href={`/job-details/${job.id}`}>
                            <a>
                              <span>
                                <img
                                  src="/assets/images/icon/apply-ellipse.svg"
                                  alt=""
                                />
                              </span>
                              {t("jobListing1.applyNow")}
                            </a>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  )}
                </div>
                 
                
                <PaginatedPage 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  className="mt-30"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default JobListing1;
