import React, {useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../../auth/AuthContext";
import { useTranslation } from "react-i18next";

// Schéma de validation Yup modifié
const schema = yup.object().shape({
  name: yup.string(),
  email: yup.string().email("Email invalide"),
  location: yup.string().required("La localisation est requise"),
  website: yup.string().url("URL invalide"),
  facebook: yup.string().url("URL invalide"),
  twitter: yup.string().url("URL invalide"),
  linkedin: yup.string().url("URL invalide"),
  pinterest: yup.string().url("URL invalide"),
});

function CompanyProfiles() {
  
  const {connectedUser, getConnectedUser, avatar, cover} = useAuth()
  const { t } = useTranslation();
  
  //Hook form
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
      name: "",
      email: "",
      location: '',
      website: "",
    },
  });

  const [logoImage, setLogoImage] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const logoFileInputRef = useRef(null);
  const coverFileInputRef = useRef(null);

  // Gestion des fichiers (logo et couverture)
  const handleLogoFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      setLogoImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCoverFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      setCoverImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Ajout des fonctions de drag and drop
  const handleLogoDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      setLogoImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCoverDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      setCoverImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleLogoDragOver = (e) => {
    e.preventDefault();
  };

  const handleCoverDragOver = (e) => {
    e.preventDefault();
  };
  
  const getLocations = async () => {
      const response = await axiosPrivate.get('locations');
      setLocations(response.data);
  }
  
  useEffect(() => {
    if(connectedUser) {
      setValue("name", connectedUser.name || "");
      setValue("facebook", connectedUser.facebook || "");
      setValue("linkedin", connectedUser.linkedin || "");
      setValue("email", connectedUser.email || "");
      setValue("website", connectedUser.website || "");
      setValue("twitter", connectedUser.twitter || "");
      setValue("pinterest", connectedUser.pinterest || "");
      setValue("location", connectedUser.location || "");
      
      // Mise à jour des aperçus d'images si disponibles
      if (connectedUser.avatarId) {
        setLogoImage(avatar);
      }
      if (connectedUser.coverId) {
        setCoverImage(cover);
      }
    }
  }, [connectedUser, avatar, cover, setValue]);

  // Soumission du formulaire
  const saveProfile = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name || "");
      formData.append("email", data.email || "");
      formData.append("location", data.location || "");
      formData.append("website", data.website || "");
      formData.append("facebook", data.facebook || "");
      formData.append("twitter", data.twitter || "");
      formData.append("linkedin", data.linkedin || "");
      formData.append("pinterest", data.pinterest || "");
      
      if (logoFileInputRef.current?.files[0]) {
        formData.append("logo", logoFileInputRef.current.files[0]);
      }
      if (coverFileInputRef.current?.files[0]) {
        formData.append("cover", coverFileInputRef.current.files[0]);
      }

      const response = await axiosPrivate.put("companies/updateCompanyProfile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      if (response.data) {
        getConnectedUser();
        toast.success("Les informations ont été enregistrées avec succès !");
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données.");
      }
    } catch (error) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
      console.error(error);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="col-lg-12">
        <div className="my-profile-inner">
          <div className="form-wrapper">
            <div className="section-title two">
              <h5>{t("companyProfiles.profil")}</h5>
              <div className="dash" />
            </div>
            <form className="profile-form" onSubmit={handleSubmit(saveProfile)}>
              <div className="section-title2">
                <h5>{t("companyProfiles.informationsEntreprise")}</h5>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="location">{t("companyProfiles.localisation")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/map-2.svg" alt="" />
                      <input
                        type="text"
                        id="location"
                        {...register("location")}
                      />
                    </div>
                    {errors.location && <p className="text-danger">{errors.location.message}</p>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="website">{t("companyProfiles.lienSiteWeb")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/website-2.svg" alt="" />
                      <input
                        type="text"
                        id="website"
                        placeholder="https://example.com"
                        {...register("website")}
                      />
                    </div>
                    {errors.website && <p className="text-danger">{errors.website.message}</p>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="facebook">{t("companyProfiles.facebook")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/facebook-2.svg" alt="" />
                      <input
                        type="text"
                        id="facebook"
                        placeholder="https://example-facebook.com"
                        {...register("facebook")}
                      />
                    </div>
                    {errors.facebook && <p className="text-danger">{errors.facebook.message}</p>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="twitter">{t("companyProfiles.twitter")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/twiter-2.svg" alt="" />
                      <input
                        type="text"
                        id="twitter"
                        placeholder="https://example-twitter.com"
                        {...register("twitter")}
                      />
                    </div>
                    {errors.twitter && <p className="text-danger">{errors.twitter.message}</p>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="linkedin">{t("companyProfiles.linkedin")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/linkedin-2.svg" alt="" />
                      <input
                        type="text"
                        id="linkedin"
                        placeholder="https://example-linkedin.com"
                        {...register("linkedin")}
                      />
                    </div>
                    {errors.linkedin && <p className="text-danger">{errors.linkedin.message}</p>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="form-inner mb-25">
                    <label htmlFor="pinterest">{t("companyProfiles.pinterest")}</label>
                    <div className="input-area">
                      <img src="/assets/images/icon/pinterest-2.svg" alt="" />
                      <input
                        type="text"
                        id="pinterest"
                        placeholder="https://example-pinterest.com"
                        {...register("pinterest")}
                      />
                    </div>
                    {errors.pinterest && <p className="text-danger">{errors.pinterest.message}</p>}
                  </div>
                </div>
              
                <div className="col-lg-12">
                  <div className="company-images-area mb-50">
                    <div className="row g-lg-4 gy-5">
                      <div className="col-lg-6 devaider1 position-relative">
                        <div className="company-logo-area">
                          <h5>{t("companyProfiles.logoEntreprise")} </h5>
                          <div className="image-uploader drag-area">
                            <div
                              className="dropzone"
                              onDrop={handleLogoDrop}
                              onDragOver={handleLogoDragOver}
                              onClick={() => logoFileInputRef.current.click()}
                            >
                              {logoImage ? (
                                <img src={logoImage} alt="Aperçu" className="preview" />
                              ) : (
                                <p>{t("companyProfiles.importerLogo")}</p>
                              )}
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleLogoFileSelect}
                              ref={logoFileInputRef}
                              style={{ display: "none" }}
                            />
                          </div>
                          <span>{t("companyProfiles.poidsMaxLogo")}</span>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="company-cover-photo-area">
                          <h5>{t("companyProfiles.photoCouverture")} </h5>
                          <div className="image-uploader drag-area">
                            <div
                              className="dropzone"
                              onDrop={handleCoverDrop}
                              onDragOver={handleCoverDragOver}
                              onClick={() => coverFileInputRef.current.click()}
                            >
                              {coverImage ? (
                                <img src={coverImage} alt="Aperçu" className="preview" />
                              ) : (
                                <p>{t("companyProfiles.importerCouverture")}</p>
                              )}
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleCoverFileSelect}
                              ref={coverFileInputRef}
                              style={{ display: "none" }}
                            />
                          </div>
                          <span>{t("companyProfiles.poidsMaxCouverture")}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12 pt-30">
                  <div className="form-inner">
                    <button className="primry-btn-2 lg-btn w-unset" type="submit">
                    {t("companyProfiles.mettreAJour")}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default CompanyProfiles;