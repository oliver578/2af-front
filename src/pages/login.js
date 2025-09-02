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
import { useAuth } from "../auth/AuthContext";


const initialState = {
  password: "",
  passwordVisible: false
};

const schema = yup.object().shape({
  email: yup.string().email("Email invalide").required("L'email est requis"),
  password: yup.string().min(6, "Le mot de passe doit contenir au moins 6 caractères").required("Le mot de passe est requis"),
});


function reducer(state, action) {
  switch (action.type) {
    case "SET_PASSWORD":
      return { ...state, password: action.payload };
    case "TOGGLE_PASSWORD_VISIBILITY":
      return { ...state, passwordVisible: !state.passwordVisible };
    default:
      throw new Error();
  }
}

function Login() {

  const [state, dispatch] = useReducer(reducer, initialState);
    const router = useRouter();

  const { login, error } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const save = async (data) => {
    try {
      await login(data.email, data.password);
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
      <div className="login-area pt-120 mb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="form-wrapper">
                <div className="form-title">
                  <h3>Connexion</h3>
                  <span />
                </div>

                <form onSubmit={handleSubmit(save)}>
                  <div className="row">
                    <div className="col-md-12">
                      <div className="form-inner mb-25">
                        <label htmlFor="email">Email *</label>
                        <div className="input-area">
                          <img
                            src="/assets/images/icon/user-2.svg"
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
                    <div className="col-md-12">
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
                      {error && <p className="text-danger">{error}</p>}
                    </div>
                    <div className="col-md-12">
                      <div className="form-agreement form-inner d-flex justify-content-between flex-wrap">
                        <div className="form-group two">
                          <input type="checkbox" id="html1" />
                          <label htmlFor="html1">
                            Se souvenir de moi
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-inner">
                        <button className="primry-btn-2" type="submit">
                          Se connecter
                        </button>
                      </div>
                    </div>
                    <h6>
                      Vous n'avez pas de compte ?{" "}
                      <Link legacyBehavior href="/register">
                        <a>Inscrivez-vous</a>
                      </Link>{" "}
                      ici
                    </h6>
                    <div className="text-center mt-3">
                    <Link legacyBehavior href="/password-request">
                        <a>Mot de passe oublié ?</a>
                      </Link>{" "}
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

export default Login;
