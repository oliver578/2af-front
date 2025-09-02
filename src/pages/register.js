import Link from "next/link";
import React, { useEffect, useReducer, useState } from "react";
import Layout from "../layout/Layout";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import axiosPrivate from "../auth/AxiosPrivate";
import axiosPublic from "../auth/AxiosPublic";


const initialState = {
  password: "",
  passwordVisible: false,
  confirmPassword: "",
  confirmPasswordVisible: false,
};

const schema = yup.object().shape({
  firstname: yup.string().required("Le prénom est requis"),
  lastname: yup.string().required("Le nom est requis"),
  name: yup.string().optional(),
  sector: yup.number().optional(),
  username: yup.string().required("Le nom d'utilisateur est requis"),
  email: yup.string().email("Email invalide").required("L'email est requis"),
  password: yup.string().min(6, "Le mot de passe doit contenir au moins 6 caractères").required("Le mot de passe est requis"),
});


function reducer(state, action) {
  switch (action.type) {
    case "SET_PASSWORD":
      return { ...state, password: action.payload };
    case "TOGGLE_PASSWORD_VISIBILITY":
      return { ...state, passwordVisible: !state.passwordVisible };
    case "SET_CONFIRM_PASSWORD":
      return { ...state, confirmPassword: action.payload };
    case "TOGGLE_CONFIRM_PASSWORD_VISIBILITY":
      return {
        ...state,
        confirmPasswordVisible: !state.confirmPasswordVisible,
      };
    default:
      throw new Error();
  }
}

function Register() {

  const [userType, setUserType] = useState("Candidat");

  const [state, dispatch] = useReducer(reducer, initialState);
  const router = useRouter();
  const [sectors, setSectors] = useState([]);

  useEffect(() => {
    getSectors();
  }, []);

  const getSectors = async () => {
    const sectorsResponse = await axiosPublic.get(
      "sectors"
    );
    if (sectorsResponse.data) {
      setSectors(sectorsResponse.data);
    }
  };


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstname: "",
      lastname: "",
      username: "",
      email: "",
      name: "",
      sector: 0,
      password: "",
    },
  });

  useEffect(() => { console.log(errors) }, [errors])

  const save = async (data) => {
    try {
      const formData = new FormData();
      formData.append("firstname", data.firstname || "");
      formData.append("lastname", data.lastname || "");
      formData.append("name", data.name || "");
      formData.append("sector", data.sector || "0");
      formData.append("username", data.username || "");
      formData.append("email", data.email || "");
      formData.append("password", data.password || "");
      formData.append("userType", userType);
      const response = await axiosPublic.post(`auth/register`, formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded", // changez le type de contenu si nécessaire
        },
      });
      if (response.data) {
        router.push('/')
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données.");
      }
    } catch (error) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
      console.error(error);
    }
  };


  const handlePasswordToggle = () => {
    dispatch({ type: "TOGGLE_PASSWORD_VISIBILITY" });
  };

  const handleConfirmPasswordToggle = () => {
    dispatch({ type: "TOGGLE_CONFIRM_PASSWORD_VISIBILITY" });
  };

  return (
    <Layout>
      <div className="register-area pt-20 mb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="form-wrapper">
                <div className="form-title">
                  <h3>Inscription</h3>
                  <span />
                </div>
                <div className="register-tab">
                  <nav>
                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                      <button
                        className={`nav-link ${userType === "Candidat" ? "active" : ""}`}
                        onClick={() => setUserType("Candidat")}
                        type="button"
                      >
                        Candidat
                      </button>
                      <button
                        className={`nav-link ${userType === "Employeur" ? "active" : ""}`}
                        onClick={() => setUserType("Employeur")}
                        type="button"
                      >
                        Employeur
                      </button>
                    </div>
                  </nav>

                  {userType === "Candidat" && (
                    <form onSubmit={handleSubmit(save)}>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="firstname">Prénom *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/user-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="firstname"
                                name="firstname"
                                {...register("firstname")}
                              />

                            </div>

                            {errors.firstname && <p className="text-danger">{errors.firstname.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="lastname">Nom *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/user-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="lastname"
                                name="lastname"
                                {...register("lastname")}
                              />
                            </div>
                            {errors.lastname && <p className="text-danger">{errors.lastname.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="username">Nom d'utilisateur *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/user-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="username"
                                name="username"
                                {...register("username")}
                              />
                            </div>
                            {errors.username && <p className="text-danger">{errors.username.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="email">Email *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/email-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="email"
                                name="email"
                                {...register("email")}
                              />
                            </div>
                            {errors.email && <p className="text-danger">{errors.email.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="password">Mot de passe*</label>
                            <input
                              type={
                                !state.passwordVisible ? "password" : "text"
                              }
                              name="password"
                              id="password"
                              placeholder="Password"
                              {...register("password")}
                            />
                            <i
                              onClick={handlePasswordToggle}
                              className={
                                !state.passwordVisible
                                  ? "bi bi-eye-slash"
                                  : "bi bi-eye-slash  bi-eye"
                              }
                              id="togglePassword"
                            />
                          </div>

                          {errors.password && <p className="text-danger">{errors.password.message}</p>}
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner">
                            <label htmlFor="password2">
                              Confirmation du mot de passe*
                            </label>
                            <input
                              type={
                                !state.confirmPasswordVisible
                                  ? "password"
                                  : "text"
                              }
                              name="confirmpassword"
                              id="password2"
                              placeholder="Confirm Password"
                              {...register("confirmedPassword")}
                            />
                            <i
                              onClick={handleConfirmPasswordToggle}
                              className={
                                !state.confirmPasswordVisible
                                  ? "bi bi-eye-slash"
                                  : "bi bi-eye-slash  bi-eye"
                              }
                            />
                          </div>

                          {errors.firstname && <p className="text-danger">{errors.firstname.message}</p>}
                        </div>
                        <div className="col-md-12">
                          <div className="form-agreement form-inner d-flex justify-content-between flex-wrap">
                            <div className="form-group two">
                              <input type="checkbox" id="html1" />
                              <label htmlFor="html1">
                                J'accepte les termes &amp;
                                conditions.
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="form-inner">
                            <button className="primry-btn-2" type="submit">
                              S'inscrire
                            </button>
                          </div>
                        </div>
                        <h6>
                          Vous avez déjà un compte ?{" "}
                          <Link legacyBehavior href="/login">
                            <a>Connectez-vous</a>
                          </Link>{" "}
                          ici
                        </h6>
                      </div>
                    </form>)}
                  {userType === "Employeur" && (
                    <form onSubmit={handleSubmit(save)}>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="firstname">Prénom *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/user-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="firstname"
                                name="firstname"
                                {...register("firstname")}
                              />

                            </div>

                            {errors.firstname && <p className="text-danger">{errors.firstname.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="lastname">Nom *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/user-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="lastname"
                                name="lastname"
                                {...register("lastname")}
                              />
                            </div>
                            {errors.lastname && <p className="text-danger">{errors.lastname.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="name">Nom de l'entreprise *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/category-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="name"
                                name="name"
                                {...register("name")}
                              />
                            </div>
                            {errors.name && <p className="text-danger">{errors.name.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label>Secteur d'activité*</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/category-2.svg"
                                alt=""
                              />
                              <select className="select1" {...register("sector")}>
                                <option value="0">Sélectionnez un secteur</option>
                                {sectors.map((s) => (
                                  <option key={s.id} value={s.id}>
                                    {s.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {errors.sector && <p className="text-danger">{errors.sector.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="username">Nom d'utilisateur *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/user-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="username"
                                name="username"
                                placeholder="robertjonson"
                                {...register("username")}
                              />
                            </div>
                            {errors.username && <p className="text-danger">{errors.username.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="email">Email *</label>
                            <div className="input-area">
                              <img
                                src="/assets/images/icon/email-2.svg"
                                alt=""
                              />
                              <input
                                type="text"
                                id="email"
                                name="email"
                                {...register("email")}
                              />
                            </div>
                            {errors.email && <p className="text-danger">{errors.email.message}</p>}
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner mb-25">
                            <label htmlFor="password">Mot de passe *</label>
                            <input
                              type={
                                !state.passwordVisible ? "password" : "text"
                              }
                              name="password"
                              id="password"
                              placeholder="Password"
                              {...register("password")}
                            />
                            <i
                              onClick={handlePasswordToggle}
                              className={
                                !state.passwordVisible
                                  ? "bi bi-eye-slash"
                                  : "bi bi-eye-slash  bi-eye"
                              }
                              id="togglePassword"
                            />
                          </div>

                          {errors.password && <p className="text-danger">{errors.password.message}</p>}
                        </div>
                        <div className="col-md-6">
                          <div className="form-inner">
                            <label htmlFor="password2">
                              Confirmation du mot de passe *
                            </label>
                            <input
                              type={
                                !state.confirmPasswordVisible
                                  ? "password"
                                  : "text"
                              }
                              name="confirmpassword"
                              id="password2"
                              placeholder="Confirm Password"
                              {...register("confirmedPassword")}
                            />
                            <i
                              onClick={handleConfirmPasswordToggle}
                              className={
                                !state.confirmPasswordVisible
                                  ? "bi bi-eye-slash"
                                  : "bi bi-eye-slash  bi-eye"
                              }
                            />
                          </div>

                          {errors.firstname && <p className="text-danger">{errors.firstname.message}</p>}
                        </div>
                        <div className="col-md-12">
                          <div className="form-agreement form-inner d-flex justify-content-between flex-wrap">
                            <div className="form-group two">
                              <input type="checkbox" id="html1" />
                              <label htmlFor="html1">
                                J'accepte les termes &amp;
                                conditions.
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="form-inner">
                            <button className="primry-btn-2" type="submit">
                              S'inscrire
                            </button>
                          </div>
                        </div>
                        <h6>
                          Vous avez déjà un compte ?{" "}
                          <Link legacyBehavior href="/login">
                            <a>Connectez-vous</a>
                          </Link>{" "}
                          ici
                        </h6>
                      </div>
                    </form>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Register;
