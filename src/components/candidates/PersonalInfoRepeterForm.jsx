import { useEffect, useState } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosPrivate from '../../auth/AxiosPrivate';


function PersonalInfoRepeterForm() {
  const [experiences, setExperiences] = useState([])
  const [countries, setCountries] = useState([])

  const getCountries = async () => {
    const response = await axiosPrivate.get('countries');
    setCountries(response.data)
  }

  useEffect(() => {
    getCountries()
  }, []);

  const acceptTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg", "image/png"];

  const schema = yup.object().shape({
    experiences: yup.array().of(
      yup.object().shape({
        company: yup.string().required("Le nom de l'entreprise est requis"),
        job: yup.string().required("Le poste est requis"),
        country: yup.string().required("Le pays est requis"),
        startDate: yup.date().required("La période de début est requise"),
        endDate: yup.date().required("La période de fin est requise")
      })
    )
  });

  useEffect(() => {
    getCandidateExperiences()
  }, [])

  useEffect(() => {
    if (experiences.length) {
      setValue('experiences', experiences.map(d => { return { company: d.company, job: d.job, country: d.country, endDate: d.endDate, startDate: d.startDate } }))
    }
  }, [experiences])

  const getCandidateExperiences = async () => {
    const response = await axiosPrivate.get("experiences/1/candidate")
    setExperiences(response.data)
  }

  // Validation
  const {
    control,
    handleSubmit,
    register,
    formState: { errors },
    setValue,
    watch
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      experiences: [{ company: '', job: '', country: '', startDate: null, endDate: null}]
    }
  });

  // Add a new set of input fields
  const handleAdd = () => {
    setValue("experiences", [
      ...watch("experiences"),
      { company: '', job: '', startDate: null, endDate: null }
    ]);
  };

  // Remove a set of input fields
  const handleRemove = (index) => {
    const updatedexperiences = watch("experiences").filter((_, idx) => idx !== index);
    setValue("experiences", updatedexperiences);
  };

  // Fonction de soumission du formulaire
  const onSubmit = async (data) => {
      console.log(data);
    try {
      const formData = new FormData();
      data.experiences.forEach((experience, index) => {
        formData.append(`experiences[${index}].company`, experience.company);
        formData.append(`experiences[${index}].job`, experience.job);
        formData.append(`experiences[${index}].countryId`, experience.country);
        if (experience.startDate) {
          const startDateStr = experience.startDate instanceof Date
            ? experience.startDate.toISOString()
            : experience.startDate;
          formData.append(`experiences[${index}].startDate`, startDateStr);
        }

        if (experience.endDate) {
          const endDateStr = experience.endDate instanceof Date
            ? experience.endDate.toISOString()
            : experience.endDate;
          formData.append(`experiences[${index}].endDate`, endDateStr);
        }
      });


      const response = await axiosPrivate.post("candidates/addExperiences", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data) {
        toast.success('Les informations professionnelles ont été enregistrées avec succès!');
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données");
      }
    } catch (e) {
      console.error("Erreur lors de la soumission:", e);
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };


  return (
    <div>
      <ToastContainer />
      <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
        <div className="section-title2">
          <h5>Expériences:</h5>
        </div>
        {watch("experiences").map((field, index) => (
          <div key={index} className="experiences-row">
            <div className="row">
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor={`experiences[${index}].company`}>Nom de l'entreprise*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/company-2.svg" alt="" />
                    <input
                      {...register(`experiences[${index}].company`)}
                      id={`experiences[${index}].company`}
                      placeholder="Apple"
                    />
                  </div>
                  {errors.experiences?.[index]?.company && (
                    <p className="text-danger">{errors.experiences[index].company.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor={`experiences[${index}].job`}>Poste*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/designation-2.svg" alt="" />
                    <input
                      {...register(`experiences[${index}].job`)}
                      id={`experiences[${index}].job`}
                      placeholder="Poste occupé"
                    />
                  </div>
                  {errors.experiences?.[index]?.job && (
                    <p className="text-danger">{errors.experiences[index].job.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-inner mb-20">
                  <label>Date de début*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/calender2.svg" alt="" />
                    <Controller
                      name={`experiences[${index}].startDate`}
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
                  {errors.experiences?.[index]?.startDate && (
                    <p className="text-danger">{errors.experiences[index].startDate.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-inner mb-20">
                  <label>Date de fin*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/calender2.svg" alt="" />
                    <Controller
                      name={`experiences[${index}].endDate`}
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
                  {errors.experiences?.[index]?.endDate && (
                    <p className="text-danger">{errors.experiences[index].endDate.message}</p>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor={`experiences[${index}].country`}>Pays*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/designation-2.svg" alt="" />
                    <input
                      {...register(`experiences[${index}].country`)}
                      id={`experiences[${index}].job`}
                      placeholder="Pays"
                    />
                    <select className="select1" {...register("country")}>
                      {countries.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                  </div>
                  {errors.experiences?.[index]?.job && (
                    <p className="text-danger">{errors.experiences[index].country.message}</p>
                  )}
                </div>
              </div>

              {index !== 0 && (
                <div className="col-md-12">
                  <button
                    type="button"
                    className="remove-education-row remove btn btn-danger"
                    onClick={() => handleRemove(index)}
                  >
                    Supprimer l'expérience
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="add-remove-btn d-flex align-items-center justify-content-between">
          <div className="add-row">
            <button
              onClick={handleAdd}
              type="button"
              className="add-experience-row"
            >
              + Ajouter une experience
            </button>
          </div>
        </div>

        <div className="col-md-12 mt-4">
          <div className="form-inner">
            <button type="submit" className="primry-btn-2 lg-btn w-unset">
              Enregistrer
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PersonalInfoRepeterForm;
