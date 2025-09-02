import Link from "next/link";
import React, { useEffect, useState } from "react";
import axiosPublic from "../../auth/AxiosPublic";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import AutocompleteInput from "../autocomplete/AutocompleteInput";


function Banner2() {
  const { t } = useTranslation();
  const router = useRouter();
  const [locationList, setLocationList] = useState([]);
  const [jobList, setJobList] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // États pour l'autocomplétion emplois/locations
  const [jobTitleInput, setJobTitleInput] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  const [locationInput, setLocationInput] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    getLocations();
    getJobs();
  }, []);

  const getLocations = async () => {
    try {
      setLoading(true);
      const response = await axiosPublic.get('locations');
      
      if (response.data && response.data.content) {
        setLocationList(response.data.content);
      } else if (Array.isArray(response.data)) {
        setLocationList(response.data);
      } else {
        console.error("Unexpected locations data format:", response.data);
        setLocationList([]);
      }
    } catch (error) {
      console.error("Error fetching locations:", error);
      setLocationList([]);
    } finally {
      setLoading(false);
    }
  }

  const getJobs = async () => {
    try {
      const response = await axiosPublic.get('jobs/search', {
        params: {
          page: 0,
          size: 4,
          query: '',
          sortField: 'id',
          sortDirection: 'desc'
        }
      });
      
      if (response.data && response.data.content) {
        setJobList(response.data.content);
      } else {
        console.error("Unexpected jobs data format:", response.data);
        setJobList([]);
      }
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setJobList([]);
    }
  };

  const handleSearch = () => {
    const searchParams = new URLSearchParams();
    
    // Ajout du titre d'emploi si saisi ou sélectionné
    if (selectedJob) {
      searchParams.append('jobId', selectedJob.id);
      searchParams.append('query', selectedJob.title);
    } else if (jobTitleInput.trim()) {
      searchParams.append('query', jobTitleInput.trim());
    }
    
    // Ajout de la localité si sélectionnée
    if (selectedLocation) {
      searchParams.append('location', selectedLocation.id);
    } else if (locationInput.trim()) {
      searchParams.append('locationName', locationInput.trim());
    }
    
    router.push(`/job-listing1?${searchParams.toString()}`);
  };

  // Gestionnaire pour la sélection de localité
  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  // Gestionnaire pour la sélection d'emploi
  const handleJobSelect = (job) => {
    setSelectedJob(job);
  };

  // Styles personnalisés
  const inputStyle = {
    textAlign: "left", 
    paddingLeft: "15px"
  };

  return (
    <div className="hero2">
      <div className="hero-wapper">
        <div className="container-fluid px-0">
          <div className="row">
            <div className="col-lg-7 d-flex align-items-center">
              <div className="hero-content">
                <h1>
                {t("banner2.title")}
                </h1>
                <p dangerouslySetInnerHTML={{ __html: t("banner2.description") }}/>
                <div className="job-search-area">
                  <form>
                  <div className="form-inner job-title">
                    <AutocompleteInput
                      placeholder={t("banner2.jobPlaceholder")}
                      value={jobTitleInput}
                      onChange={setJobTitleInput}
                      onSelect={handleJobSelect}
                      options={jobList}
                      displayProperty="title"
                      valueProperty="id"
                      loading={loading}
                      noOptionsMessage={t("banner2.noJobs")}
                      minCharsToShow={1}
                      inputStyle={inputStyle}
                      filterByStart={false} // Changé à false pour permettre la recherche plus flexible
                      ignoreAccents={true}
                      searchByWords={true} // Activer la nouvelle fonctionnalité de recherche par mots
                    />
                    </div>
                    <div className="form-inner category">
                      <AutocompleteInput
                        placeholder={t("banner2.locationPlaceholder")}
                        value={locationInput}
                        onChange={setLocationInput}
                        onSelect={handleLocationSelect}
                        options={locationList}
                        displayProperty="name"
                        valueProperty="id"
                        loading={loading}
                        noOptionsMessage={t("banner2.noLocations")}
                        minCharsToShow={1}
                        inputStyle={inputStyle}
                        filterByStart={false} // Changé à false pour permettre la recherche plus flexible
                        ignoreAccents={true}
                        searchByWords={true} // Activer la nouvelle fonctionnalité de recherche par mots
                      />
                    </div>
                    <div className="form-inner">
                      <Link href={'#'} onClick={handleSearch} className="primry-btn-2">
                        <img src="/assets/images/icon/search-icon.svg" alt="" />{" "}
                        {t("banner2.search")}
                      </Link>
                    </div>
                  </form>
                </div>
                <div className="suggest-tag">
                  <h6>
                    <i className="bi bi-bookmark-fill" />
                    {t("banner2.suggestedTags")}
                  </h6>
                  <ul>
                  {jobList && jobList.length > 0 ? (
                      jobList.slice(0, 3).map((job, index) => (
                        <li key={job.id || job._id}>
                          <span>{job.title}{index < 2 ? "," : ""}</span>
                        </li>
                      ))
                    ) : (
                      <li>{t("banner2.loadingTags")}</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-5 d-flex jsutify-content-end">
              <div className="banner-image-area">
                {/* Le reste du composant reste inchangé */}
                <div className="banner-img-left">
                  <div className="banner-img1">
                    <img
                      className="img-fluid"
                      src="/assets/images/bg/home2-banner-01.png"
                      alt=""
                    />
                  </div>
                  <div className="banner-img2">
                    <img
                      className="img-fluid"
                      src="/assets/images/bg/home2-banner-02.png"
                      alt=""
                    />
                  </div>
                </div>
                <div className="banner-img-center">
                  <div className="banner-img3">
                    <img
                      className="img-fluid"
                      src="/assets/images/bg/home2-banner-03.png"
                      alt=""
                    />
                  </div>
                  <div className="banner-img4">
                    <div className="user-area">
                      <ul>
                        <li>
                          <img src="/assets/images/bg/user31.png" alt="" />
                        </li>
                        <li>
                          <img src="/assets/images/bg/user32.png" alt="" />
                        </li>
                        <li>
                          <img src="/assets/images/bg/user33.png" alt="" />
                        </li>
                        <li>
                          <div className="total-user">
                            <h6>21k</h6>
                          </div>
                        </li>
                      </ul>
                      <p>{t("banner2.registeredUsers")}</p>
                    </div>
                  </div>
                </div>
                <div className="banner-img-right">
                  <div className="banner-img5">
                    <div className="new-job-list">
                      <h3>2400+</h3>
                      <p>{t("banner2.jobOffersListed")}</p>
                    </div>
                  </div>
                  <div className="banner-img6">
                    <img
                      className="img-fluid"
                      src="/assets/images/bg/home2-banner-04.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner2;