import { useEffect, useState } from "react";
import axiosPublic from "../../auth/AxiosPublic";
import axiosPrivate from "../../auth/AxiosPrivate";


const FilterSidebar = ({ onApplyFilters }) => {
    const [sectors, setSectors] = useState([]);
    const [contractTypes, setContractTypes] = useState([]);
    const [educationLevels, setEducationLevels] = useState([]);

    const [selectedSector, setSelectedSector] = useState('');
    const [selectedContractType, setSelectedContractType] = useState('');
    const [selectedEducation, setSelectedEducation] = useState('');

    useEffect(() => {
        getSectors();
        getContractTypes();
        getEducationLevels();
    }, []);

    const getSectors = async () => {
        try {
            const response = await axiosPublic.get('sectors');
            setSectors(response.data || []);
        } catch (error) {
            console.error("Error fetching sectors:", error);
            setSectors([]);
        }
    };

    const getContractTypes = async () => {
        try {
            const response = await axiosPublic.get('contract-types');
            setContractTypes(response.data || []);
        } catch (error) {
            console.error("Error fetching contract types:", error);
            setContractTypes([]);
        }
    };

    const getEducationLevels = async () => {
        try {
            const response = await axiosPublic.get('levels');
            setEducationLevels(response.data || []);
        } catch (error) {
            console.error("Error fetching education levels:", error);
            setEducationLevels([]);
        }
    };

    const applyFilters = () => {
        const filters = {
            sector: selectedSector,
            contractType: selectedContractType,
            education: selectedEducation
        };

        onApplyFilters(filters);
    };

    const handleSectorChange = (e) => {
        setSelectedSector(e.target.value);
        setTimeout(() => applyFilters(), 0);
    };

    const handleContractTypeChange = (e) => {
        setSelectedContractType(e.target.value);
        setTimeout(() => applyFilters(), 0);
    };

    const handleEducationChange = (e) => {
        setSelectedEducation(e.target.value);
        setTimeout(() => applyFilters(), 0);
    };

    const resetFilters = () => {
        setSelectedSector('');
        setSelectedContractType('');
        setSelectedEducation('');

        onApplyFilters({
            sector: '',
            contractType: '',
            education: ''
        });
    };

    return (
        <div className="filter-area" id="sidebar">
            <h5>Filtrer par :</h5>

            <div className="select-area mb-15">
                <select 
                    className="select1" 
                    value={selectedSector}
                    onChange={handleSectorChange}
                >
                    <option value="">Sector</option>
                    {sectors.map(prof => (
                        <option key={prof.id} value={prof.id}>
                            {prof.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="select-area mb-15">
                <select 
                    className="select1"
                    value={selectedContractType}
                    onChange={handleContractTypeChange}
                >
                    <option value="">Type de contrat</option>
                    {contractTypes.map(type => (
                        <option key={type.id} value={type.id}>
                            {type.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="select-area mb-15">
                <select 
                    className="select1"
                    value={selectedEducation}
                    onChange={handleEducationChange}
                >
                    <option value="">Niveau d'éducation</option>
                    {educationLevels.map(edu => (
                        <option key={edu.id} value={edu.id}>
                            {edu.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="button-group mt-25">
                <button
                    className="primry-btn-2 lg-btn w-100"
                    onClick={resetFilters}
                >
                    Réinitialiser les filtres
                </button>
            </div>
        </div>
    );
};

export default FilterSidebar;