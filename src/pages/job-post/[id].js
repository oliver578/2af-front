import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import CreatableSelect from "react-select/creatable";
import Breadcrumb from "../../components/common/Breadcrumb";
import Layout from "../../layout/Layout";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosPrivate from "../../auth/AxiosPrivate";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import withAuth from "../../auth/withAuth";
import TextareaWithFormat from "../../components/text-editor/TextareaWithFormat";

const components = {
  DropdownIndicator: null,
  IndicatorsContainer: () => null,
};
const createOption = (label) => ({
  label,
  value: label,
});

function JobPost() {
  const router = useRouter();
  const { id } = router.query;
  const { t } = useTranslation();
  const [inputValue, setInputValue] = React.useState("");
  const [tagValue, setTagValue] = React.useState([]);

  const [sectors, setSectors] = useState([]);
  const [contractTypes, setContractTypes] = useState([]);
  const [availabilities, setAvailabilities] = useState([]);
  const [levels, setLevels] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [locations, setLocations] = useState([]);
  const [job, setJob] = useState({});



  const getJob = async () => {
    const response = await axiosPrivate.get(`jobs/${id}/show`);
    setJob(response.data)
  }


  // Initialisation yup
  const schema = yup.object({
    title: yup.string().required("Le title du poste est requis"),
    sector: yup
      .number()
      .min(1, "Le secteur d'emploi est requis")
      .required("Le secteur d'emploi est requis"),
    level: yup
      .number()
      .min(1, "Le niveau d'étude est requis")
      .required("Le niveau d'étude est requis"),
    location: yup
      .number()
      .min(1, "Le salaire d'étude est requis")
      .required("Le salaire d'étude est requis"),
    salary: yup
      .number()
      .min(1, "Le salaire d'étude est requis")
      .required("Le salaire d'étude est requis"),
    postNumber: yup
      .number()
      .min(1, "Le nombre de poste vacants est requis")
      .required("Le nombre de post vacants est requis"),
    availability: yup
      .number()
      .min(1, "La disponibilité du poste est requise")
      .required("La disponibilité du poste est requise"),
    sector: yup
      .number()
      .min(1, "La disponibilité du poste est requise")
      .required("La disponibilité du poste est requise"),
    contractType: yup
      .number()
      .min(1, "Le type de contrat est requis")
      .required("Le type de contrat est requis"),
    profession: yup
      .string()
      .required("La profession est requise"),
    experienceYear: yup
      .number()
      .min(1, "Le niveau d'expérience est requis")
      .required("Le niveau d'expérience est requis"),
    limitDate: yup
      .date()
      .typeError("Veuillez entrer une date valide")
      .required("La date limite est requise"),
    description: yup
      .string()
      .required("veuillez entrer une description"),
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      sector: "0",
      postNumber: "",
      availability: "0",
      contractType: "0",
      profession: "",
      experienceYear: "",
      limitDate: new Date(),
      description: "",
      level: "0",
      salary: "0",
      location: "0",
    },
  });

  // Récupération des données depuis l'API
  useEffect(() => {
    if (job.id) {
      setValue("title", job.title)
      setValue("postNumber", job.postNumber || 0)
      setValue("description", job.description || '')
      setValue("profession", job.profession || '')
      setValue("experienceYear", job.experienceYear || 0)
      setValue("contractType", job.contractType?.id || 0)
      setValue("sector", job.sector?.id || 0)
      setValue("availability", job.availability?.id || 0)
      setValue("level", job.level?.id || 0)
      setValue("salary", job.salary?.id || 0)
      setValue("location", job.location?.id || 0)
      setTagValue(
        job.skills.split(",").map((skill) => createOption(skill))
      );

      if (job.limitDate) {
        const parsedDate = new Date(job.limitDate);
        if (!isNaN(parsedDate.getTime())) {
          setValue("limitDate", parsedDate); // pas .split("T")[0]
        }
      }
    }
  }, [job, sectors, contractTypes, availabilities, levels, salaries, locations]);

  useEffect(() => {
    if (id) getJob();
  }, [id]);

  useEffect(() => {
    getSectors();
    getContractTypes();
    getAvailabilities();
    getLevels();
    getSalaries();
    getLocations();
  }, []);

  const getSectors = async () => {
    const sectorsResponse = await axiosPrivate.get(
      "sectors"
    );
    if (sectorsResponse.data) {
      setSectors(sectorsResponse.data);
    }
  };

  const getContractTypes = async () => {
    const contractTypesResponse = await axiosPrivate.get(
      "contract-types"
    );
    if (contractTypesResponse.data) {
      setContractTypes(contractTypesResponse.data);
    }
  };

  const getLevels = async () => {
    const levelsResponse = await axiosPrivate.get(
      "levels"
    );
    if (levelsResponse.data) {
      setLevels(levelsResponse.data);
    }
  };

  const getSalaries = async () => {
    const salariesResponse = await axiosPrivate.get(
      "salaries"
    );
    if (salariesResponse.data) {
      setSalaries(salariesResponse.data);
    }
  };

  const getLocations = async () => {
    const locationsResponse = await axiosPrivate.get(
      "locations"
    );
    if (locationsResponse.data) {
      setLocations(locationsResponse.data);
    }
  };

  const getAvailabilities = async () => {
    const availabilitiesResponse = await axiosPrivate.get(
      "availabilities"
    );
    if (availabilitiesResponse.data) {
      setAvailabilities(availabilitiesResponse.data);
    }
  };

  const handleRadioChange = (event) => {
    setShowInputBox(event.target.value);
  };

  const handleKeyDown = (event) => {
    if (!inputValue) return;
    switch (event.key) {
      case "Enter":
      case "Tab":
        setTagValue((prev) => [...prev, createOption(inputValue)]);
        setInputValue("");
        event.preventDefault();
    }
  };

  const handleEditorChange = (content, editor) => {
    setEditorContent(content);
  };

  const saveJobs = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title || "");
      formData.append("levelId", data.level || "0");
      formData.append("postNumber", data.postNumber || "0");
      formData.append("availabilityId", data.availability || "0");
      formData.append("contractTypeId", data.contractType || "0");
      formData.append("profession", data.profession || "");
      formData.append("salaryId", data.salary || "0");
      formData.append("locationId", data.location || "0");
      formData.append("sectorId", data.sector || "0");
      formData.append("experienceYear", data.experienceYear || "");
      formData.append("limitDate", data.limitDate ? data.limitDate.toISOString() : "");
      formData.append("description", data.description || "");

      // Ajout des competences
      if (tagValue.length > 0) {
        const competences = tagValue
          .map((competence) => competence.value)
          .join(",");
        formData.append("skills", competences);
      }

      let response

      if (job.id) {
        response = await axiosPrivate.put(`jobs/${job.id}`, formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
      }
      else {
        response = await axiosPrivate.post("jobs", formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
      }

      if (response.data) {
        reset();
        router.push('/company/company-job-list')
      } else {
        toast.error(
          "Une erreur est survenue lors de la publication de l'offre"
        );
      }
    } catch (e) {
      toast.error(
        "Erreur de connexion au serveur. Veuillez réessayer plus tard."
      );
      console.error(e);
    }
  };

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      border: "none",
      backgroundColor: "transparent",
      boxShadow: "none",
      "&:hover": {
        borderColor: "none",
      },
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 9999,
    }),
    multiValue: (provided, state) => ({
      ...provided,
      color: "white",
      backgroundColor: "#00a7ac",
    }),
    multiValueLabel: (provided, state) => ({
      ...provided,
      color: "white",
    }),
    multiValueRemove: (provided, state) => ({
      ...provided,
      color: "white",
      ":hover": {
        backgroundColor: "#dc3545",
        color: "white",
      },
    }),
    ValueContainer: (provided, state) => ({
      ...provided,
      display: "flex",
      backgroundColor: "#343a40",
      flexWrap: "nowrap",
    }),
  };

  return (
    <Layout>
      <Breadcrumb pageName={t("jobPost.pageName")} pageTitle={t("jobPost.pageTitle")} />
      <div className="job-post-area pt-120 mb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="form-wrapper">
                <ToastContainer />
                <form onSubmit={handleSubmit(saveJobs)}>
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="section-title2">
                        <h5>{t("jobPost.postInfo")}</h5>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-inner mb-25">
                        <label htmlFor="title">{t("jobPost.title")} <span className="text-danger">*</span></label>
                        <div className="input-area">
                          <img src="/assets/images/icon/company-2.svg " alt="" />
                          <input
                            type="text"
                            id="title"
                            placeholder="Ingénieur UI/UX Senior"
                            {...register("title")}
                          />
                        </div>
                        {errors.title && (
                          <span className="error text-danger">
                            {errors.title.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label>{t("jobPost.sector")} <span className="text-danger">*</span></label>
                        <div className="input-area">
                          <img src="/assets/images/icon/category-2.svg" alt="" />
                          <select className="select1" {...register("sector")}>
                            <option value="0">{t("jobPost.selectSector")}</option>
                            {sectors.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.sector && (
                          <span className="error text-danger">
                            {errors.sector.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label>{t("jobPost.contractType")} <span className="text-danger">*</span></label>
                        <div className="input-area">
                          <img src="/assets/images/icon/company-2.svg" alt="" />
                          <select
                            className="select1"
                            {...register("contractType")}
                          >
                            <option value="0">
                              {t("jobPost.selectContractType")}
                            </option>
                            {contractTypes.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.contractType && (
                          <span className="error text-danger">
                            {errors.contractType.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label htmlFor="postNumber">{t("jobPost.postNumber")} <span className="text-danger">*</span></label>
                        <div className="input-area">
                          <img src="/assets/images/icon/user-2.svg" alt="" />
                          <input
                            type="number"
                            id="postNumber"
                            placeholder={t("jobPost.availablePosts")}
                            {...register("postNumber")}
                          />
                        </div>
                        {errors.postNumber && (
                          <span className="error text-danger">
                            {errors.postNumber.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label>
                          {t("jobPost.availability")} <span className="text-danger">*</span>
                        </label>
                        <div className="input-area">
                          <img src="/assets/images/icon/company-2.svg" alt="" />
                          <select
                            className="select1"
                            {...register("availability")}
                          >
                            <option value="0">
                              {t("jobPost.selectAvailability")}
                            </option>
                            {availabilities.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.availability && (
                          <span className="error text-danger">
                            {errors.availability.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label>
                          {t("jobPost.salary")} <span className="text-danger">*</span>
                        </label>
                        <div className="input-area">
                          <img src="/assets/images/icon/company-2.svg" alt="" />
                          <select
                            className="select1"
                            {...register("salary")}
                          >
                            <option value="0">
                              {t("jobPost.selectSalary")}
                            </option>
                            {salaries.map((a) => (
                              <option key={a.id} value={a.id}>
                                {a.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.salary && (
                          <span className="error text-danger">
                            {errors.salary.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label htmlFor="experienceYear">
                          {t("jobPost.experienceYear")} <span className="text-danger">*</span>
                        </label>
                        <div className="input-area">
                          <img src="/assets/images/icon/email-2.svg" alt="" />
                          <input
                            type="number"
                            id="experienceYear"
                            placeholder={t("jobPost.requiredExperience")}
                            {...register("experienceYear")}
                          />
                        </div>
                        {errors.experienceYear && (
                          <span className="error text-danger">
                            {errors.experienceYear.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label htmlFor="experienceYear">
                          {t("jobPost.level")} <span className="text-danger">*</span>
                        </label>
                        <div className="input-area">
                          <img src="/assets/images/icon/email-2.svg" alt="" />
                          <select
                            className="select1"
                            {...register("level")}
                          >
                            <option value="0">
                              {t("jobPost.selectLevel")}
                            </option>
                            {levels.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.level && (
                          <span className="error text-danger">
                            {errors.level.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label htmlFor="experienceYear">
                          {t("jobPost.location")} <span className="text-danger">*</span>
                        </label>
                        <div className="input-area">
                          <img src="/assets/images/icon/email-2.svg" alt="" />
                          <select
                            className="select1"
                            {...register("location")}
                          >
                            <option value="0">
                              {t("jobPost.selectLocation")}
                            </option>
                            {locations.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.location && (
                          <span className="error text-danger">
                            {errors.location.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label htmlFor="experienceYear">
                          {t("jobPost.profession")} <span className="text-danger">*</span>
                        </label>
                        <div className="input-area">
                          <img src="/assets/images/icon/email-2.svg" alt="" />
                          <input
                            type="text"
                            id="profession"
                            {...register("profession")}
                          />
                        </div>
                        {errors.profession && (
                          <span className="error text-danger">
                            {errors.profession.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="form-inner mb-25">
                        <label htmlFor="datepicker9">{t("jobPost.limitDate")} <span className="text-danger">*</span></label>
                        <div className="input-area">
                          <img src="/assets/images/icon/calender2.svg" alt="" />
                          <Controller
                            control={control}
                            name="limitDate"
                            render={({ field }) => (
                              <DatePicker
                                selected={field.value}
                                onChange={(date) => field.onChange(date)}
                                placeholderText={t("jobPost.selectDate")}
                                className="calendar"
                                dateFormat="yyyy/MM/dd"
                              />
                            )}
                          />
                        </div>
                        {errors.limitDate && (
                          <span className="error text-danger">
                            {errors.limitDate.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-8">
                      <div className="form-inner select-jobtag mb-25">
                        <label>{t("jobPost.skills")} <span className="text-danger">*</span></label>
                        <div className="input-area">
                          <img src="/assets/images/icon/search-2.svg" alt="" />
                          <CreatableSelect
                            components={components}
                            inputValue={inputValue}
                            isClearable
                            isMulti
                            menuIsOpen={false}
                            styles={customStyles}
                            onChange={(newValue) => setTagValue(newValue)}
                            name="skills"
                            onInputChange={(newValue) =>
                              setInputValue(newValue)
                            }
                            onKeyDown={handleKeyDown}
                            placeholder={t("jobPost.typeSkill")}
                            value={tagValue}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="form-inner mb-30">
                        <label htmlFor="summernote1">
                          {t("jobPost.description")} <span className="text-danger">*</span>
                        </label>
                        <TextareaWithFormat
                          control={control}
                          name="description"
                          placeholder="Décrivez votre projet ici..."
                        />
                        {errors.description && (
                          <span className="error text-danger">
                            {errors.description.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="form-inner">
                        <button
                          className="primry-btn-2 lg-btn w-unset"
                          type="submit"
                        >
                          {t("jobPost.save")}
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default withAuth(JobPost);
