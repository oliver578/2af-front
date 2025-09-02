import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CandidateLayout from "../../layout/CandidateLayout";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import withAuth from "../../auth/withAuth";
import { useTranslation } from "react-i18next";



const schema = yup.object({
  password: yup
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .required("Le mot de passe est requis"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Les mots de passe doivent correspondre")
    .required("La confirmation du mot de passe est requise"),
  location : yup
    .string()
    .optional()
});

function Settings() {
  const { t } = useTranslation();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const saveData = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();
      formData.append("password", data.password || "");
      formData.append("confirmPassword", data.confirmPassword || "");
      formData.append("location", data.location || "");
      const response = await axiosPrivate.put("candidates/updatePassword", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response);

      if (response.data) {
        reset()
        toast.success("Les informations ont été enregistrées avec succès !");
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données");
      }
    } catch (e) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };

  const handeleDelete = async () => {
    try {
      const response = await axiosPrivate.delete("candidates/delete", {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (response.data) {
        toast.success("Votre compte a été supprimé avec succès !");
      } else {
        toast.error("Une erreur est survenue lors de la suppression du compte");
      }
    } catch (e) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  }


  return (
    <>
    <CandidateLayout>
      
      <div className="col-lg-9">
      <ToastContainer />
        <div className="form-wrapper">
          <form className="profile-form" onSubmit={handleSubmit(saveData)}>
            <div className="section-title2">
              <h5 className="d-flex align-items-baseline gap-1">
                <img src="/assets/images/icon/profile-settings.svg" alt="" />{" "}
                {t("companySettingArea.parametreProfil")}
              </h5>
            </div>
            <div className="change-password-area mb-40">
              <div className="row">
                <div className="col-lg-12">
                  <div className="info-title">
                    <h6>{t("companySettingArea.modifierMotDePasse")}</h6>
                    <div className="dash" />
                  </div>
                </div>

                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="password">{t("companySettingArea.nouveauMotDePasse")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/lock-2.svg" alt="" />
                      <input
                        type="password"
                        id="password"
                        placeholder={t("companySettingArea.motDePasse")}
                        {...register("password")}
                      />
                    </div>
                    {errors.password && (
                      <span className="error text-danger">
                        {errors.password.message}
                      </span>
                    )}
                  </div>
                </div>

               
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="confirmPassword">{t("companySettingArea.confirmerMotDePasse")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/lock-2.svg" alt="" />
                      <input
                        type="password"
                        id="confirmPassword"
                        placeholder={t("companySettingArea.confirmerMotDePasse")}
                        {...register("confirmPassword")}
                      />
                    </div>
                    {errors.confirmPassword && (
                      <span className="error text-danger">
                        {errors.confirmPassword.message}
                      </span>
                    )}
                  </div>
                </div>

               
                <div className="col-md-12 pt-10">
                  <div className="form-inner">
                    <button className="primry-btn-2 lg-btn w-unset" type="submit">
                      {t("companySettingArea.modifier")}
                    </button>
                  </div>
                </div>
              </div>
            </div>


            <div className="privacy-security-area">
            <div className="row">
                <div className="col-lg-12">
                  <div className="info-title">
                    <h6>{t("companySettingArea.confidentialiteSecurite")}</h6>
                    <div className="dash" />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="single-permission mb-3">
                    <div className="title">
                      <h6>{t("companySettingArea.desactiverCompte")}</h6>
                      <p>
                      {t("companySettingArea.desactiverCompteDescription")}
                      </p>
                    </div>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexSwitchCheckDefault3"
                      />
                    </div>
                  </div>
                  <div className="single-permission align-items-start">
                    <div className="title">
                      <h6>{t("companySettingArea.supprimerCompte")}</h6>
                      <p>
                      {t("companySettingArea.supprimerCompteDescription")}
                      </p>
                    </div>
                    <div className="delete-btn">
                      <button type="button" onClick={handeleDelete}>{t("companySettingArea.supprimer")} </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-12 pt-50">
              <div className="form-inner">
                <button className="primry-btn-2 lg-btn w-unset" type="submit">
                  {t("companySettingArea.mettreAJour")}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </CandidateLayout>
    </>
  );
}

export default withAuth(Settings);
