import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axiosPrivate from "../../auth/AxiosPrivate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";


function diplomaRepeterForm() {

  const [diplomas, setDiplomas] = useState([])
  const { connectedUser } = useAuth();

  // Validation Schema with Yup
  const schema = yup.object().shape({
    qualification: yup.string().required("La spécialité est requise"),
    school: yup.string().required("Le nom de l'institut est requis"),
    yearOfObtaining: yup.string().required("La date de début est requise")
  });

  useEffect(() => {
    if(connectedUser?.id) getCandidateDiplomas()
  }, [connectedUser])

  const getCandidateDiplomas = async () => {
    const response = await axiosPrivate.get(`diplomas/${connectedUser.id}/candidate`)
    setDiplomas(response.data)
    console.log(response.data)
  }

  // React Hook Form initialization
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { qualification: "", label: "", yearOfObtaining: '' }
  });

  // Handle form submission
  const onSubmit = async (data) => {
    try {
      console.log(data);
      const formData = new FormData();

      formData.append(`label`, data.qualification);
      formData.append(`school`, data.school);
      formData.append(`yearOfObtaining`, data.yearOfObtaining);

      const response = await axiosPrivate.post("diplomas", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data) {
        getCandidateDiplomas()
        reset()
        toast.success('Les informations de formation ont été enregistrées avec succès!');
      } else {
        toast.error("Une erreur est survenue lors de l'enregistrement des données");
      }
    } catch (e) {
      console.error("Erreur lors de la soumission:", e);
      toast.error("Erreur de connexion au serveur. Veuillez réessayer plus tard.");
    }
  };

  const deleteDiploma = async (id) => {
    const response = await axiosPrivate.delete(`diplomas/${id}`);
    if(response.data) {
      getCandidateDiplomas()
    }

  }

  return (
    <div>
      <ToastContainer />
      <div className="my-profile-inner">
        <div className="form-wrapper mb-60">
          <div className="section-title">
            <h5>Formations </h5>
          </div>
          <form className="profile-form" onSubmit={handleSubmit(onSubmit)}>
          {diplomas.length ? <div className="col-md-12">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Spécialité</th>
                  <th>Institut/Université</th>
                  <th>Année d'obtention</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {diplomas.map(d => <tr key={d.id}>
                  <td>{d.label}</td>
                  <td>{d.school}</td>
                  <td>{d.yearOfObtaining}</td>
                  <td>
                    <button type="button" onClick={() => deleteDiploma(d.id)} className="btn btn-sm btn-danger"><i className="fa fa-trash"></i></button>
                  </td>
                </tr>)}
              </tbody>
            </table>
            <hr />
          </div> : ''}
            <div className="row mb-4">
              <div className="col-md-5">
                <div className="form-inner mb-25">
                  <label>Spécialité*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/major.svg" alt="" />
                    <input
                      type="text"
                      placeholder="Géosciences"
                      {...register(`qualification`)}
                    />
                  </div>
                  {errors.qualification && (
                    <p className="text-danger">{errors.qualification.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-5">
                <div className="form-inner mb-25">
                  <label>Institut/Université*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/univercity.svg" alt="" />
                    <input
                      type="text"
                      placeholder="Nom de l'institut/ Université..."
                      {...register(`school`)}
                    />
                  </div>
                  {errors.label && (
                    <p className="text-danger">{errors.school.message}</p>
                  )}
                </div>
              </div>

              <div className="col-md-2">
                <div className="form-inner mb-25">
                  <label>Année*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/calender2.svg" alt="" />
                    <input
                      type="number"
                      placeholder="Année d'obtention..."
                      {...register(`yearOfObtaining`)}
                    />
                  </div>
                  {errors.yearOfObtaining && (
                    <p className="text-danger">{errors.yearOfObtaining.message}</p>
                  )}
                </div>
              </div>

            </div>

            <div className="col-md-12 mt-4">
              <div className="form-inner">
                <button
                  className="primry-btn-2 lg-btn w-unset"
                  type="submit"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default diplomaRepeterForm;