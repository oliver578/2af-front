import React, { useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import CreatableSelect from "react-select/creatable";
import EducatonRepeterForm from "../../components/candidates/DiplomaRepeterForm";
import PersonalInfoRepeterForm from "../../components/candidates/PersonalInfoRepeterForm";
import CandidateLayout from "../../layout/CandidateLayout";
import ProfesionalRepeterForm from "../../components/candidates/ProfesionalRepeterForm";
import SocialNetworkRepeterForm from "../../components/candidates/SocialNetworkRepeterForm";
import withAuth from "../../auth/withAuth";
import { useTranslation } from "react-i18next";



const components = {
  DropdownIndicator: null,
  IndicatorsContainer: () => null,
};
const createOption = (label) => ({
  label,
  value: label,
});
function EditProfile() {
  const { t } = useTranslation();
  const [files, setFiles] = useState([]);
  const [inputValue, setInputValue] = React.useState("");
  const [value, setValue] = React.useState([]);
  const [startDate, setStartDate] = React.useState(new Date());
  const [image, setImage] = useState("");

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
  // image end
  const handleKeyDown = (event) => {
    if (!inputValue) return;
    switch (event.key) {
      case "Enter":
      case "Tab":
        setValue((prev) => [...prev, createOption(inputValue)]);
        setInputValue("");
        event.preventDefault();
    }
  };

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      border: "1px solid rgba(0, 167, 172, 0.12)",

      backgroundColor: "transparent",
      boxShadow: "none",
      "&:hover": {
        borderColor: "none",
      },
    }),
    menu: (provided, state) => ({
      ...provided,
      zIndex: 9999,
    }),
    multiValue: (provided, state) => ({
      ...provided,
      color: "white",
      backgroundColor: "#00a7ac",
    }),
    multiValueLabel: (provided, state) => ({
      ...provided,
      color: "white",
    }),
    multiValueRemove: (provided, state) => ({
      ...provided,
      color: "white",
      ":hover": {
        backgroundColor: "#dc3545",
        color: "white",
      },
    }),
    ValueContainer: (provided, state) => ({
      ...provided,
      display: "flex",
      backgroundColor: "#343a40",
      flexWrap: "nowrap",
    }),
  };

  return (
    <CandidateLayout>      
      <div className="col-lg-9">
    <div className="my-profile-inner">
      <div className="form-wrapper mb-60">
        <div className="section-title">
          <h5>{t("candidateMenu.myCv")}</h5>
        </div>
              <ProfesionalRepeterForm />
            </div>
          </div>
        </div>
    </CandidateLayout>
  );
}

export default withAuth(EditProfile);
