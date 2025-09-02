import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../../auth/AuthContext";
import { useTranslation } from "react-i18next";


function ProfesionalRepeterForm() {
  
  const acceptTypes = ["image/jpeg", "image/png", "image/jpg", "image/gif"];

 const {connectedUser, getConnectedUser} = useAuth();
 const { t } = useTranslation();
 
 const [levels, setLevels] = useState([])
 const [salaries, setSalaries] = useState([])
 const [availabilities, setAvailabilities] = useState([])

const getLevels = async () => {
  const response = await axiosPrivate.get('levels');
  setLevels(response.data)
}
const getSalaries = async () => {
  const response = await axiosPrivate.get('salaries');
  setSalaries(response.data)
}
const getAvailabilitiess = async () => {
  const response = await axiosPrivate.get('availabilities');
  setAvailabilities(response.data)
}

 useEffect(() => {
  getLevels()
  getSalaries()
  getAvailabilitiess()
}, [])

  useEffect(() => {
      if(connectedUser) {
        setValue("profession", connectedUser.profession)
        setValue("level", connectedUser.level?.id)
        setValue("salary", connectedUser.salary?.id)
        setValue("availability", connectedUser.availability?.id)
        setValue("currentJob", connectedUser.currentJob)
        setValue("description", connectedUser.description)
      }
    }, [connectedUser])

  const schema = yup.object({
    profession: yup.string().required("Poste requis"),
    level: yup.number().min(1, "Le niveau d'étude est requis").required("Le niveau d'étude est requise"),
    availability: yup.number().min(1, "La disponibilité est requise").required("La disponibilité est requise"),
    salary: yup.number().min(1, "Le salaire est requis").required("Le salaire est requis"),
    currentJob: yup.string().required("Poste requis"),
    description: yup.string().optional(),
  });



  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      profession: "",
      level: "",
      salary: "",
      availability: "",
      currentJob: "",
      description: ""
      
    },
  });

  // Fonction pour gérer la soumission du formulaire
  const saveProfile = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();
      formData.append("profession", data.profession || "");
      formData.append("levelId", data.level || "0");
      formData.append("availabilityId", data.availability || "0");
      formData.append("salaryId", data.salary || "0");
      formData.append("description", data.description || "");
      formData.append("currentJob", data.currentJob || "");
      const response = await axiosPrivate.put("candidates/updateProfessionalProfile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      if (response.data) {
        getConnectedUser()
        toast.success('Les informations ont été enregistrées avec succès!')
      }
      else toast.error("Une erreur est survenue lors de l'enregistrement des données")
    }
    catch (e) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.")
    }
  };


  return (
    <div>
      <ToastContainer />
      <form className="edit-profile-form profile-form  mb-60" onSubmit={handleSubmit(saveProfile)}>
        <div className="row">
          <div className="col-md-6">
            <div className="form-inner mb-25">
              <label htmlFor="profession">{t("profesionalRepeterForm.professionLabel")}<span className="text-danger">*</span></label>
              <div className="input-area">
                <img src="/assets/images/icon/company-2.svg" alt="" />
              <input
                  type="text"
                  id="profession"
                  {...register("profession")}
                  placeholder="Profession"
                />
              </div>
              {errors.profession && <span className="error text-danger">{errors.profession.message}</span>}
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-inner mb-25">
              <label htmlFor="level">{t("profesionalRepeterForm.studyLevelLabel")}<span className="text-danger">*</span></label>
              <div className="input-area">
                <img src="/assets/images/icon/company-2.svg" alt="" />
                      <select className="select1" {...register("level")}>
                      {levels.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                      </select>
              </div>
              {errors.level && <span className="error text-danger">{errors.level.message}</span>}
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-inner mb-25">
              <label htmlFor="salary">{t("profesionalRepeterForm.salaryLabel")}<span className="text-danger">*</span></label>
              <div className="input-area">
                <img src="/assets/images/icon/company-2.svg" alt="" />
                      <select className="select1" {...register("salary")}>
                      {salaries.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                      </select>
              </div>
              {errors.salary && <span className="error text-danger">{errors.salary.message}</span>}
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-inner mb-25">
              <label htmlFor="availability">{t("profesionalRepeterForm.availabilityLabel")}<span className="text-danger">*</span></label>
              <div className="input-area">
                <img src="/assets/images/icon/company-2.svg" alt="" />
                      <select className="select1" {...register("availability")}>
                      {availabilities.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                      </select>
              </div>
              {errors.availability && <span className="error text-danger">{errors.availability.message}</span>}
            </div>
          </div>

          <div className="col-md-12">
            <div className="form-inner mb-25">
              <label htmlFor="currentJob">{t("profesionalRepeterForm.currentJobLabel")}<span className="text-danger">*</span></label>
              <div className="input-area">
                <img src="/assets/images/icon/designation-2.svg" alt="" />
                <input
                  type="text"
                  id="currentJob"
                  {...register("currentJob")}
                  placeholder={t("profesionalRepeterForm.currentJobPlaceholder")}
                />
              </div>
              {errors.currentJob && <span className="error text-danger">{errors.currentJob.message}</span>}
            </div>
          </div>


          <div className="col-md-12">
            <div className="form-inner mb-50">
              <label htmlFor="description">{t("profesionalRepeterForm.professionalGoalLabel")}<span className="text-danger">*</span></label>
              <textarea
                name="description"
                id="description"
                {...register("description")}
                placeholder={t("profesionalRepeterForm.professionalGoalPlaceholder")}
              />
              {errors.description && <span className="error text-danger">{errors.description.message}</span>}
            </div>
          </div>
          <div className="col-md-12">
              <div className="form-inner">
                <button
                  className="primry-btn-2 lg-btn w-unset"
                  type="submit"
                >
                  {t("profesionalRepeterForm.updateButton")}
                </button>
              </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProfesionalRepeterForm;