import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosPrivate from "../../../auth/AxiosPrivate";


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

function ManagerSettingArea() {
  const {
    register,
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
      const response = await axiosPrivate.put("companies", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log(response);

      if (response.data) {
        toast.success("Les informations ont été enregistrées avec succès !");
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données");
      }
    } catch (e) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };


  return (
    <>
    
      
      <div className="col-lg-12">
      <ToastContainer />
        <div className="form-wrapper">
          <form className="profile-form" onSubmit={handleSubmit(saveData)}>
            <div className="section-title2">
              <h5 className="d-flex align-items-baseline gap-1">
                <img src="/assets/images/icon/profile-settings.svg" alt="" />{" "}
                Paramètre du profil
              </h5>
            </div>
            <div className="change-password-area mb-40">
              <div className="row">
                <div className="col-lg-12">
                  <div className="info-title">
                    <h6>Modifier votre mot de passe</h6>
                    <div className="dash" />
                  </div>
                </div>

                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="password">Nouveau mot de passe*</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/lock-2.svg" alt="" />
                      <input
                        type="password"
                        id="password"
                        placeholder="Mot de passe"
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
                    <label htmlFor="confirmPassword">Confirmer le mot de passe*</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/lock-2.svg" alt="" />
                      <input
                        type="password"
                        id="confirmPassword"
                        placeholder="Confirmer le mot de passe"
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
                      Modifier
                    </button>
                  </div>
                </div>
              </div>
            </div>

            

            <div className="privacy-security-area">
              <div className="row">
                <div className="col-lg-12">
                  <div className="info-title">
                    <h6>Confidentialité & Sécurité</h6>
                    <div className="dash" />
                  </div>
                </div>
                <div className="col-lg-12">
                  <div className="single-permission mb-2">
                    <div className="title">
                      <h6>Alertes emploi</h6>
                    </div>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexSwitchCheckDefault1"
                      />
                    </div>
                  </div>
                  <div className="single-permission mb-30">
                    <div className="title">
                      <h6>Visibilité du CV</h6>
                    </div>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexSwitchCheckDefault2"
                      />
                    </div>
                  </div>
                  <div className="single-permission mb-3">
                    <div className="title">
                      <h6>Désactiver le compte</h6>
                      <p>
                        Si vous vous reconnectez, vous pourrez voir toutes les offres d'emploi correspondantes et obtenir toutes les informations.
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
                      <h6>Supprimer le compte</h6>
                      <p>
                        Si vous supprimez votre compte, vous ne pourrez plus obtenir des informations sur les offres d'emploi correspondantes.
                      </p>
                    </div>
                    <div className="delete-btn">
                      <button type="reset">Supprimer</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-12 pt-50">
              <div className="form-inner">
                <button className="primry-btn-2 lg-btn w-unset" type="submit">
                  Mettre à jour
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default ManagerSettingArea;
