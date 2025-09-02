import React, { useEffect, useRef, useState } from "react";
import CandidateLayout from "../../layout/CandidateLayout";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../../auth/AuthContext";
import withAuth from "../../auth/withAuth";
import { useTranslation } from "react-i18next";


function MyProfile() {

  const avatarFileInputRef = useRef(null);
  const { connectedUser, getConnectedUser, avatar } = useAuth()
  const { t } = useTranslation();
  const [logoImage, setLogoImage] = useState("");


  const [titles, setTitles] = useState([])
  const [countries, setCountries] = useState([])
  const [maritalStatuses, setMaritalStatuses] = useState([])

  const getMaxDate = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 18);
    return date;
  };

  const getTitles = async () => {
    const response = await axiosPrivate.get('titles');
    setTitles(response.data)
  }
  const getCountries = async () => {
    const response = await axiosPrivate.get('countries');
    setCountries(response.data)
  }
  const getMaritalStatuses = async () => {
    const response = await axiosPrivate.get('marital-statuses');
    setMaritalStatuses(response.data)
  }

  useEffect(() => {
    getTitles()
    getCountries()
    getMaritalStatuses()
  }, []);


  useEffect(() => {
    if (connectedUser) {
      setValue("firstname", connectedUser.firstname)
      setValue("lastname", connectedUser.lastname)
      setValue("phone", connectedUser.phone)
      setValue("address", connectedUser.address)
      setValue("dateOfBirth", connectedUser.dateOfBirth ? connectedUser.dateOfBirth.split("T")[0] : null)
      setValue("gender", connectedUser.gender?.id || 0)
      setValue("location", connectedUser.location || '')
      setValue("citizenship", connectedUser.citizenship?.id || 0)
      setValue("maritalStatus", connectedUser.maritalStatus?.id || 0)
      if (connectedUser.avatarId) {
        setLogoImage(avatar);
      }
    }
  }, [connectedUser, avatar])

  //Image
  const fileInputRef = useRef(null);
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };
  const handleClick = () => {
    fileInputRef.current.click();
  };
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const acceptTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg", "image/png"];

  // Définition du schéma de validation avec Yup

  const schema = yup.object({
    firstname: yup.string().required("Le prénom est requis"),
    lastname: yup.string().required("Le prénom est requis"),
    phone: yup
      .string()
      .required("Le numéro de téléphone est requis"),
    address: yup
      .string()
      .required("Le numéro de téléphone est requis"),
    dateOfBirth: yup
      .date()
      .typeError("Veuillez entrer une date valide")
      .max(getMaxDate(), "Vous devez avoir au moins 18 ans")
      .required("La date de naissance est requise"),
    location: yup.string().required("La localité est requise"),
    citizenship: yup.number().min(1, "La nationalité est requise").required("La nationalité est requise"),
    gender: yup.number().min(1, "Le genre est requis").required("La genre est requis"),
    maritalStatus: yup.number().min(1, "La situation matrimoniale est requise").required("La situation matrimoniale est requise"),
    avatar: yup
      .mixed()
      .optional(),
  });

  // Initialisation de React Hook Form avec le resolver Yup
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstname: "",
      lastname: "",
      phone: "",
      address: "",
      dateOfBirth: new Date(),
      location: '',
      citizenship: 0,
      gender: 0,
      maritalStatus: 0,
    },
  });

  console.log(watch("avatar"), errors)

  // Fonction pour gérer la soumission du formulaire
  const saveProfile = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();
      formData.append("firstname", data.firstname || "");
      formData.append("lastname", data.lastname || "");
      formData.append("phone", data.phone || "");
      formData.append("address", data.address || "");
      formData.append("location", data.location || "");
      formData.append("citizenshipId", data.citizenship || "0");
      formData.append("genderId", data.gender || "0");
      formData.append("maritalStatusId", data.maritalStatus || "0");
      formData.append("dateOfBirth", data.dateOfBirth?.toISOString());
      if (avatarFileInputRef.current?.files[0]) {
        formData.append("avatar", avatarFileInputRef.current.files[0]);
      }
      const response = await axiosPrivate.put("candidates/updateProfile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      if (response.data) {
        getConnectedUser()
        toast.success('SUCCESS')
      }
      else {
        toast.error("ELSE ERROR")
      }
    }
    catch (e) {
      console.log(e.message)
      toast.error("CATCH ERROR")
    }
  };

  const handleAvatarFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      setLogoImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

    // Ajout des fonctions de drag and drop
    const handleAvatarDrop = (e) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarImage(reader.result);
      };
      reader.readAsDataURL(file);
    };

  const handleAvatarDragOver = (e) => {
    e.preventDefault();
  };
  

  return (
    <>

      <ToastContainer />
      <CandidateLayout>
        <div className="col-lg-9">
          <div className="my-profile-inner">
            <div className="form-wrapper mb-60">
              <div className="section-title">
                <h5>{t("myProfilePage.title")} </h5>
              </div>
              <form className="profile-form" onSubmit={handleSubmit(saveProfile)}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.firstnameLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img src="/assets/images/icon/user-2.svg" alt="" />
                        <input
                          type="text"
                          {...register("firstname")}
                        />
                      </div>
                      {errors.firstname && (
                        <p className="text-danger">{errors.firstname.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.lastnameLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img src="/assets/images/icon/user-2.svg" alt="" />
                        <input
                          type="text"
                          {...register("lastname")}
                        />
                      </div>
                      {errors.lastname && (
                        <p className="text-danger">{errors.lastname.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-xxl-2 col-lg-12">

                    <div className="image-uploader drag-area">
                      <div
                        className="dropzone"
                        onDrop={handleAvatarDrop}
                        onDragOver={handleAvatarDragOver}
                        onClick={() => avatarFileInputRef.current.click()}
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
                        onChange={handleAvatarFileSelect}
                        ref={avatarFileInputRef}
                        style={{ display: "none" }}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.phoneLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img src="/assets/images/icon/phone-2.svg" alt="" />
                        <input
                          type="text"
                          {...register("phone")}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-danger">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.birthDateLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img src="/assets/images/icon/email-2.svg" alt="" />
                        <input
                          type="date"
                          {...register("dateOfBirth")}
                        />
                      </div>
                      {errors.dateOfBirth && (
                        <p className="text-danger">{errors.dateOfBirth.message}</p>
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
                        <select className="select1" {...register("citizenship")}>
                          {countries.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                        </select>
                      </div>
                      {errors.citizenship && (
                        <p className="text-danger">
                          {errors.citizenship.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.locationLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img
                          src="/assets/images/icon/qualification-2.svg"
                          alt=""
                        />
                        <input
                          type="text"
                          {...register("location")}
                        />
                      </div>
                      {errors.location && (
                        <p className="text-danger">
                          {errors.location.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.addressLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img src="/assets/images/icon/address-2.svg" alt="" />
                        <input
                          type="text"
                          {...register("address")}
                        />
                      </div>
                      {errors.address && (
                        <p className="text-danger">{errors.address.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.civilityLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img
                          src="/assets/images/icon/qualification-2.svg"
                          alt=""
                        />
                        <select className="select1" {...register("gender")}>
                          {titles.map(gender => <option key={gender.id} value={gender.id}>{gender.name}</option>)}
                        </select>
                      </div>
                      {errors.gender && (
                        <p className="text-danger">
                          {errors.gender.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="form-inner mb-25">
                      <label>{t("myProfilePage.maritalStatusLabel")}<span className="text-danger">*</span></label>
                      <div className="input-area">
                        <img
                          src="/assets/images/icon/qualification-2.svg"
                          alt=""
                        />
                        <select className="select1" {...register("maritalStatus")}>
                          {maritalStatuses.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
                        </select>
                      </div>
                      {errors.maritalStatus && (
                        <p className="text-danger">
                          {errors.maritalStatus.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="form-inner">
                      <button
                        className="primry-btn-2 lg-btn w-unset"
                        type="submit"
                      >
                        {t("myProfilePage.updateButton")}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </CandidateLayout>
    </>
  );
}

export default withAuth(MyProfile);