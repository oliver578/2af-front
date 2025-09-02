import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";

function SocialNetworkRepeterForm() {

  const {connectedUser} = useAuth({})

  useEffect(() => {

      if(connectedUser?.id) {
        setValue("facebook", connectedUser.facebook)
        setValue("twitter", connectedUser.twitter)
        setValue("linkedin", connectedUser.linkedin)
        setValue("pinterest", connectedUser.pinterest)
      }
    }, [connectedUser])
  
  const schema = yup.object({
    facebook: yup
      .string()
      .url("Veuillez entrer une URL valide")
      .required("Le lien Facebook est requis"),
    twitter: yup
      .string()
      .url("Veuillez entrer une URL valide")
      .required("Le lien Twitter est requis"),
    linkedin: yup
      .string()
      .url("Veuillez entrer une URL valide")
      .required("Le lien LinkedIn est requis"),
    pinterest: yup
      .string()
      .url("Veuillez entrer une URL valide")
      .required("Le lien Pinterest est requis"),
  });

  // Initialisation de React Hook Form avec le resolver Yup
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      facebook: "",
      twitter: "",
      linkedin: "",
      pinterest: "",
      
    },
  });

  // Fonction pour gérer la soumission du formulaire
  const saveProfile = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();
      formData.append("facebook", data.facebook || "");
      formData.append("twitter", data.twitter || "");
      formData.append("linkedin", data.linkedin || "");
      formData.append("pinterest", data.pinterest || "");
      const response = await axiosPrivate.put("candidates/updateSNetworkProfile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      console.log(response)
      if (response.data) toast.success('Les informations ont été enregistrées avec succès!')
      else toast.error("Une erreur est survenue lors de l'enregistrement des données")
    }
    catch (e) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.")
    }
  };


  return (
    <div>
      <ToastContainer />
      <div className="form-wrapper">
        <div className="section-title">
          <h5>Réseaux sociaux:</h5>
        </div>
        <form className="profile-form" onSubmit={handleSubmit(saveProfile)}>
          <div className="row">
            <div className="col-md-6">
              <div className="form-inner mb-25">
                <label htmlFor="facebook">Facebook</label>
                <div className="input-area">
                  <img src="/assets/images/icon/facebook-2.svg" alt="" />
                  <input
                    type="text"
                    id="facebook"
                    name="facebook"
                    placeholder="https://example-facebook.com"
                    {...register("facebook")}
                  />
                </div>
                {errors.facebook && (
                  <span className="error text-danger">{errors.facebook.message}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-inner mb-25">
                <label htmlFor="twitter">Twitter</label>
                <div className="input-area">
                  <img src="/assets/images/icon/twitter-2.svg" alt="" />
                  <input
                    type="text"
                    id="twitter"
                    name="twitter"
                    placeholder="https://example-twitter.com"
                    {...register("twitter")}
                  />
                </div>
                {errors.twitter && (
                  <span className="error text-danger">{errors.twitter.message}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-inner mb-25">
                <label htmlFor="linkedin">LinkedIn</label>
                <div className="input-area">
                  <img src="/assets/images/icon/linkedin-2.svg" alt="" />
                  <input
                    type="text"
                    id="linkedin"
                    name="linkedin"
                    placeholder="https://example-linkedin.com"
                    {...register("linkedin")}
                  />
                </div>
                {errors.linkedin && (
                  <span className="error text-danger">{errors.linkedin.message}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-inner mb-25">
                <label htmlFor="pinterest">Pinterest</label>
                <div className="input-area">
                  <img src="/assets/images/icon/pinterest-2.svg" alt="" />
                  <input
                    type="text"
                    id="pinterest"
                    name="pinterest"
                    placeholder="https://example-pinterest.com"
                    {...register("pinterest")}
                  />
                </div>
                {errors.pinterest && (
                  <span className="error text-danger">{errors.pinterest.message}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-inner mb-25">
                <label htmlFor="dribble">Dribbble</label>
                <div className="input-area">
                  <img src="/assets/images/icon/dribble-2.svg" alt="" />
                  <input
                    type="text"
                    id="dribble"
                    name="dribble"
                    placeholder="https://example-dribbble.com"
                    {...register("dribble")}
                  />
                </div>
                {errors.dribble && (
                  <span className="error text-danger">{errors.dribble.message}</span>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="form-inner mb-50">
                <label htmlFor="behance">Behance</label>
                <div className="input-area">
                  <img src="/assets/images/icon/behance-2.svg" alt="" />
                  <input
                    type="text"
                    id="behance"
                    name="behance"
                    placeholder="https://example-behance.com"
                    {...register("behance")}
                  />
                </div>
                {errors.behance && (
                  <span className="error text-danger">{errors.behance.message}</span>
                )}
              </div>
            </div>

            <div className="col-md-12">
              <div className="form-inner">
                <button
                  className="primry-btn-2 lg-btn w-unset"
                  type="submit"
                >
                  Modifier
                </button>
              </div>
            </div>
          </div>
      </form>
      </div>
    </div>
  );
}

export default SocialNetworkRepeterForm;