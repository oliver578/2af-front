import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContactForm() {
  const schema = yup.object({
    name: yup
      .string()
      .required("Le nom est requis"),
    email: yup
      .string()
      .email("Veuillez entrer une adresse email valide")
      .required("L'email est requis"),
    phone: yup
      .string(),
    companyName: yup
      .string(), 
    message: yup
      .string()
      .required("Le message est requis"),
  });

  // Initialisation de React Hook Form avec le resolver Yup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      companyName: "",
      message: ""
    }
  });

  const submitContactForm = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("companyName", data.companyName || "");
      formData.append("message", data.message);
      
      const response = await axiosPrivate.post("contacts", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      console.log(response);
      if (response.data) {
        toast.success('Votre message a été envoyé avec succès!');
        reset();
      } else {
        toast.error("Une erreur est survenue lors de l'envoi du message");
      }
    } catch (e) {
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };

  return (
    <>
      <div className="col-lg-6">
        
        <div className="contact-form form-wrapper">
          <form onSubmit={handleSubmit(submitContactForm)}>
          <ToastContainer />
            <div className="row">
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor="name">Votre Nom*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/user-2.svg" alt="" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Mr. Jackson Mile"
                      {...register("name")}
                    />
                  </div>
                  {errors.name && (
                    <span className="error text-danger">{errors.name.message}</span>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor="email">Email*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/email-2.svg" alt="" />
                    <input
                      type="text"
                      id="email"
                      name="email"
                      placeholder="info@example.com"
                      {...register("email")}
                    />
                  </div>
                  {errors.email && (
                    <span className="error text-danger">{errors.email.message}</span>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor="phone">Télephone*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/phone-2.svg" alt="" />
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      placeholder="+880-17 *** *** **"
                      {...register("phone")}
                    />
                  </div>
                  
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor="companyName">
                    Nom de l'entreprise (Optionnel)
                  </label>
                  <div className="input-area">
                    <img
                      src="/assets/images/icon/company-2.svg"
                      alt=""
                    />
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      placeholder="Nom de l'entreprise"
                      {...register("companyName")}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="form-inner mb-40">
                  <label htmlFor="message">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Message..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <span className="error text-danger">{errors.message.message}</span>
                  )}
                </div>
              </div>
              <div className="col-md-12">
                <div className="form-inner">
                  <button
                    className="primry-btn-2 lg-btn w-unset"
                    type="submit"
                  >
                    Envoyer
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default ContactForm;