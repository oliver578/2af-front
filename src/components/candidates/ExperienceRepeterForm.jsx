import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { useTranslation } from "react-i18next";
import { localDate } from "../../utils/Helper";


function experienceRepeterForm() {

  const [experiences, setExperiences] = useState([])
  const [countries, setCountries] = useState([])
  const { connectedUser } = useAuth();
  const { t } = useTranslation();


  // Validation Schema with Yup
  const schema = yup.object().shape({
    company: yup.string().required("Le nom de l'entreprise est requis"),
    job: yup.string().required("Le poste est requis"),
    country: yup.string().required("Le pays est requis"),
    startDate: yup.date().required("La période de début est requise"),
    endDate: yup.date().required("La période de fin est requise")
  });

  useEffect(() => {
    getCountries()
  }, [])

  useEffect(() => {
    if (connectedUser?.id) getCandidateExperiences()
  }, [connectedUser])

  const getCandidateExperiences = async () => {
    const response = await axiosPrivate.get(`experiences/${connectedUser.id}/candidate`)
    setExperiences(response.data)
    console.log(response.data)
  }
  
  const getCountries = async () => {
    const response = await axiosPrivate.get(`countries`)
    setCountries(response.data)
    console.log(response.data)
  }


  // React Hook Form initialization
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { company: "", job: "", countryId: 0, startDate:null, endDate: null }
  });

  console.log(errors)

  // Handle form submission
  const onSubmit = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();

        formData.append(`company`, data.company);
        formData.append(`job`, data.job);
        formData.append(`countryId`, data.country);
        if (data.startDate) {
          const startDateStr = data.startDate instanceof Date
            ? data.startDate.toISOString()
            : data.startDate;
          formData.append(`startDate`, startDateStr);
        }

        if (data.endDate) {
          const endDateStr = data.endDate instanceof Date
            ? data.endDate.toISOString()
            : data.endDate;
          formData.append(`endDate`, endDateStr);
        }

      const response = await axiosPrivate.post("experiences", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data) {
        getCandidateExperiences()
        reset()
        toast.success('Les informations de formation ont été enregistrées avec succès!');
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données");
      }
    } catch (e) {
      console.error("Erreur lors de la soumission:", e);
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };

  const deleteExperience = async (id) => {
    const response = await axiosPrivate.delete(`experiences/${id}`);
    if (response.data) {
      getCandidateExperiences()
    }

  }

  return (
    <div>
      <ToastContainer />
      <div className="my-profile-inner">
        <div className="form-wrapper mb-60">
          <div className="section-title">
            <h5>Expériences </h5>
          </div>
          <form className="profile-form" onSubmit={handleSubmit(onSubmit)}>
            {experiences.length ? <div className="col-md-12">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Entreprise</th>
                    <th>Emploi</th>
                    <th>Date de début</th>
                    <th>Date de fin</th>
                    <th>Pays</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {experiences.map(d => <tr key={d.id}>
                    <td>{d.company}</td>
                    <td>{d.job}</td>
                    <td>{localDate(d.startDate)}</td>
                    <td>{localDate(d.endDate)}</td>
                    <td>{d.country?.name}</td>
                    <td>
                      <button type="button" onClick={() => deleteExperience(d.id)} className="btn btn-sm btn-danger"><i className="fa fa-trash"></i></button>
                    </td>
                  </tr>)}
                </tbody>
              </table>
              <hr />
            </div> : ''}
             <div className="row">
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor={`company`}>Nom de l'entreprise*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/company-2.svg" alt="" />
                    <input
                      {...register(`company`)}
                      id={`company`}
                      placeholder="Apple"
                    />
                  </div>
                  {errors.company && (
                    <p className="text-danger">{errors.company.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor={`job`}>Poste*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/designation-2.svg" alt="" />
                    <input
                      {...register(`job`)}
                      id={`job`}
                      placeholder="Poste occupé"
                    />
                  </div>
                  {errors.job && (
                    <p className="text-danger">{errors.job.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-inner mb-20">
                  <label>Date de début*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/calender2.svg" alt="" />
                    <Controller
                      name={`startDate`}
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value}
                          onChange={(date) => field.onChange(date)}
                          placeholderText="Date de début"
                          className="calendar"
                        />
                      )}
                    />
                  </div>
                  {errors.startDate && (
                    <p className="text-danger">{errors.startDate.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-inner mb-20">
                  <label>Date de fin*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/calender2.svg" alt="" />
                    <Controller
                      name={`endDate`}
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value}
                          onChange={(date) => field.onChange(date)}
                          placeholderText="Date de fin"
                          className="calendar"
                        />
                      )}
                    />
                  </div>
                  {errors.endDate && (
                    <p className="text-danger">{errors.endDate.message}</p>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.nationalityLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img
                          src="/assets/images/icon/qualification-2.svg"
                          alt=""
                        />
                        <select className="select1" {...register("country")}>
                          {countries.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                        </select>
                      </div>
                      {errors.country && (
                        <p className="text-danger">
                          {errors.country.message}
                        </p>
                      )}
                    </div>
              </div>
            </div>
            <div className="col-md-12 mt-4">
              <div className="form-inner">
                <button
                  className="primry-btn-2 lg-btn w-unset"
                  type="submit"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default experienceRepeterForm;