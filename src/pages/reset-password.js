import Link from "next/link";
import React, { useEffect, useReducer, useState } from "react";
import Layout from "../layout/Layout";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import { useSearchParams } from 'next/navigation';
import axiosPublic from "../auth/AxiosPublic";


const initialState = {
  password: "",
  passwordVisible: false,
  confirmPassword: "",
  confirmPasswordVisible: false,
};

const schema = yup.object().shape({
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
  
    const searchParams = useSearchParams();
    const code = searchParams.get('code');
    const email = searchParams.get('email');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      password: "",
    },
  });

  useEffect(() => { console.log(errors) }, [errors])

  const save = async (data) => {
    try {
      const response = await axiosPublic.post(`auth/resetPassword`, {
        code: code || '',
        email: email || '',
        password: data.password || ''
      });
      if (response.data) {
        router.push('/login')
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
          
                  <form onSubmit={handleSubmit(save)}>
                      <div className="row">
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
                        </div>
                        <div className="col-md-12">
                          <div className="form-inner mb-25">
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
                          <div className="form-inner">
                            <button className="primry-btn-2" type="submit">
                              Enregistrer le nouveau mot de passe
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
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
