import React, { useState, useEffect, useRef } from "react";

const AutocompleteInput = ({
  placeholder,
  value,
  onChange,
  onSelect,
  options,
  displayProperty,
  valueProperty,
  loading,
  noOptionsMessage,
  className,
  inputStyle,
  suggestionsStyle,
  suggestionItemStyle,
  minCharsToShow = 1, 
  filterByStart = true, // Filtrer par le début du mot par défaut
  ignoreAccents = true, // Ignorer les accents par défaut
  searchByWords = true, // Nouvelle option pour chercher des mots individuels
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const suggestionsRef = useRef(null);

  // Fonction pour normaliser le texte (supprimer les accents)
  const normalizeText = (text) => {
    if (!text || !ignoreAccents) return text;
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };

  // Filtrer les options lorsque la valeur change
  useEffect(() => {
    if (!value || value.trim().length < minCharsToShow) {
      setFilteredOptions([]);
      setShowSuggestions(false);
      return;
    }

    const normalizedInput = normalizeText(value.toLowerCase());
    
    const filtered = options.filter(option => {
      const normalizedOption = normalizeText(option[displayProperty].toLowerCase());
      
      if (searchByWords) {
        // Diviser la saisie en mots individuels
        const searchWords = normalizedInput.split(/\s+/).filter(word => word.length >= minCharsToShow);
        
        // Diviser l'option en mots individuels
        const optionWords = normalizedOption.split(/\s+/);
        
        // Vérifier si chaque mot de recherche correspond à au moins un mot de l'option
        return searchWords.some(searchWord => {
          if (filterByStart) {
            // Vérifier si un mot de l'option commence par le mot de recherche
            return optionWords.some(optionWord => optionWord.startsWith(searchWord));
          } else {
            // Vérifier si un mot de recherche est inclus dans l'option
            return normalizedOption.includes(searchWord);
          }
        });
      } else if (filterByStart) {
        // Comportement original - filtrer les résultats qui commencent par la saisie
        return normalizedOption.startsWith(normalizedInput);
      } else {
        // Comportement original - filtrer les résultats qui contiennent la saisie n'importe où
        return normalizedOption.includes(normalizedInput);
      }
    });
    
    setFilteredOptions(filtered);
    setShowSuggestions(true);
  }, [value, options, displayProperty, minCharsToShow, filterByStart, ignoreAccents, searchByWords]);

  // Détecter les clics à l'extérieur pour fermer les suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Gérer le changement de texte
  const handleInputChange = (e) => {
    onChange(e.target.value);
    if (e.target.value.trim().length >= minCharsToShow) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Gérer la sélection d'un élément
  const handleSelectOption = (option) => {
    onChange(option[displayProperty]);
    onSelect(option);
    setShowSuggestions(false);
  };

  // Mettre en surbrillance les parties correspondantes du texte
  const highlightMatches = (text, query) => {
    if (!query || query.trim() === "") return text;
    
    const normalizedText = normalizeText(text.toLowerCase());
    const normalizedQuery = normalizeText(query.toLowerCase());
    
    if (searchByWords) {
      // Diviser la requête en mots
      const searchWords = normalizedQuery.split(/\s+/).filter(word => word.length > 0);
      
      if (searchWords.length === 0) return text;
      
      // Créer une expression régulière pour tous les mots de recherche
      // avec le marqueur 'i' pour ignorer la casse
      const regex = new RegExp(`(${searchWords.join('|')})`, 'gi');
      
      // Diviser le texte en fonction des mots correspondants
      const parts = text.split(regex);
      
      // Renvoyer le texte avec les parties correspondantes en surbrillance
      return (
        <>
          {parts.map((part, i) => {
            const isMatch = searchWords.some(word => 
              normalizeText(part.toLowerCase()) === word
            );
            return isMatch ? <strong key={i}>{part}</strong> : part;
          })}
        </>
      );
    } else if (normalizedText.startsWith(normalizedQuery)) {
      // Comportement original pour la mise en surbrillance
      const matchLength = query.length;
      const match = text.substring(0, matchLength);
      const rest = text.substring(matchLength);
      
      return (
        <>
          <strong>{match}</strong>
          {rest}
        </>
      );
    }
    
    return text;
  };

  const defaultInputStyle = {
    height: "46px",
    width: "100%",
    border: "none",
    borderRadius: "0",
    padding: "5px 20px",
    fontSize: "15px",
    fontWeight: "400",
    outline: "none",
    textAlign: "left" 
  };

  const defaultSuggestionsStyle = {
    position: "absolute",
    width: "100%",
    maxHeight: "200px",
    overflowY: "auto",
    backgroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "0 0 4px 4px",
    zIndex: 10,
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
  };

  const defaultSuggestionItemStyle = {
    padding: "8px 15px",
    cursor: "pointer",
    borderBottom: "1px solid #f0f0f0",
    transition: "background-color 0.2s",
    textAlign: "left"
  };

  return (
    <div className={`autocomplete-container ${className || ''}`} ref={suggestionsRef}>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleInputChange}
        onFocus={() => value && value.trim().length >= minCharsToShow && setShowSuggestions(true)}
        style={{ ...defaultInputStyle, ...inputStyle }}
      />
      
      {/* Liste des suggestions */}
      {showSuggestions && filteredOptions.length > 0 && (
        <div className="suggestions-list" style={{ ...defaultSuggestionsStyle, ...suggestionsStyle }}>
          {filteredOptions.map((option, index) => (
            <div 
              key={option[valueProperty] || index}
              className="suggestion-item"
              onClick={() => handleSelectOption(option)}
              style={{ ...defaultSuggestionItemStyle, ...suggestionItemStyle }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#f6f6f6"}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
            >
              {highlightMatches(option[displayProperty], value)}
            </div>
          ))}
        </div>
      )}
      
      {/* Message quand aucun résultat */}
      {showSuggestions && value && value.trim().length >= minCharsToShow && filteredOptions.length === 0 && !loading && (
        <div className="no-suggestions" style={{
          position: "absolute",
          width: "100%",
          padding: "10px 15px",
          backgroundColor: "#fff",
          border: "1px solid #eee",
          borderRadius: "0 0 4px 4px",
          zIndex: 10,
          color: "#666",
          textAlign: "left"
        }}>
          {noOptionsMessage || "Aucune suggestion trouvée"}
        </div>
      )}
    </div>
  );
};

export default AutocompleteInput;