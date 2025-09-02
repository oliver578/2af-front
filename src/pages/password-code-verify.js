import React, {  } from "react";
import Layout from "../layout/Layout";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import axiosPublic from "../auth/AxiosPublic";
import { useSearchParams } from 'next/navigation';
import { useRouter } from "next/router";

const schema = yup.object().shape({
  code: yup.string().required("Le code est requis")
});


function PasswordCodeVerify() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      code: ""
    },
  });

  const save = async (data) => {
    try {
      const response = await axiosPublic.post(`auth/verifyCode`, {
        email: email || '',
        code: data.code || ''
      });
      if (response.data) {
        router.push('/reset-password?email='+email+'&code='+data.code)
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données.");
      }
    } catch (error) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
      console.error(error);
    }
  };

  return (
    <Layout>
      <div className="login-area pt-120 mb-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="form-wrapper">
                <div className="form-title">
                  <h3>Vérification du code de réinitialisation</h3>
                  <span />
                </div>

                <form onSubmit={handleSubmit(save)}>
                  <div className="row">
                    <div className="col-md-12">
                      <div className="form-inner mb-25">
                        <label htmlFor="code">Code *</label>
                        <div className="input-area">
                          <img
                            src="/assets/images/icon/user-2.svg"
                            alt=""
                          />
                          <input
                            type="text"
                            id="code"
                            name="code"
                            {...register("code")}
                          />
                        </div>
                        {errors.code && <p className="text-danger">{errors.code.message}</p>}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-inner">
                        <button className="primry-btn-2" type="submit">
                          Vérifier le code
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
    </Layout>
  );
}

export default PasswordCodeVerify;
