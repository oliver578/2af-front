import React from "react";
import { useFieldArray } from "react-hook-form";
import "react-datepicker/dist/react-datepicker.css";

function WorkAreaRepeter({ control, register, errors }) {
  
  const { fields, append, remove } = useFieldArray({
    control,
    name: "workAreas"
  });

  const handleAdd = () => {
    append({
      workingField: "",
      icon: null,
      description: ""
    });
  };

  return (
    <>
      {fields.map((field, index) => (
        <div key={field.id} className="edit-profile-form profile-form mt-30">
          <div className="section-title2">
            <h5>Zone de travail:</h5>
          </div>
          <div className="education-row">
            <div className="row">
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label htmlFor={`workAreas.${index}.workingField`}>Domaine de travail*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/company-2.svg" alt="" />
                    <input
                      type="text"
                      id={`workAreas.${index}.workingField`}
                      placeholder="Frontend Developer"
                      {...register(`workAreas.${index}.workingField`)}
                    />
                  </div>
                  {errors?.workAreas?.[index]?.workingField && (
                    <p className="error-message text-danger">{errors.workAreas[index].workingField.message}</p>
                  )}
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-inner mb-25">
                  <label>Ajouter une icône*</label>
                  <div className="input-area">
                    <img src="/assets/images/icon/company-2.svg" alt="" />
                    <input 
                      type="file" 
                      {...register(`workAreas.${index}.icon`)}
                    />
                  </div>
                  {errors?.workAreas?.[index]?.icon && (
                    <p className="error-message text-danger">{errors.workAreas[index].icon.message}</p>
                  )}
                </div>
              </div>
              <div className="col-md-12">
                <div className="form-inner mb-40">
                  <label htmlFor={`workAreas.${index}.description`}>Description courte*</label>
                  <textarea
                    id={`workAreas.${index}.description`}
                    placeholder="Description du domaine de travail"
                    {...register(`workAreas.${index}.description`)}
                  />
                  {errors?.workAreas?.[index]?.description && (
                    <p className="error-message text-danger">{errors.workAreas[index].description.message}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
          {index !== 0 && (
            <div className="add-row">
              <button
                className="remove-education-row remove"
                onClick={() => remove(index)}
                type="button"
              >
                Supprimer la zone de travail
              </button>
            </div>
          )}
          <div className="add-remove-btn d-flex align-items-center justify-content-between">
            <div className="add-row">
              <button
                onClick={handleAdd}
                type="button"
                className="add-education-row"
              >
                Ajouter une zone de travail+
              </button>
            </div>
          </div>
        </div>
      ))}
      {fields.length === 0 && (
        <div className="add-remove-btn d-flex align-items-center justify-content-between mt-30">
          <div className="add-row">
            <button
              onClick={handleAdd}
              type="button"
              className="add-education-row"
            >
              Ajouter une zone de travail+
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default WorkAreaRepeter;