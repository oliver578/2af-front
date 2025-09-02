import React from "react";
import { useTranslation } from "react-i18next";

function PaginatedPage({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  maxPagesToShow = 5,
  className = "" 
}) {
  const { t } = useTranslation();
  
  // Si pas de pages à afficher ou une seule page, ne pas afficher la pagination
  if (!totalPages || totalPages <= 1) {
    return null;
  }

  // Calcul des pages à afficher
  const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      onPageChange(newPage);
    }
  };

  return (
    <div className={`row ${className}`}>
      <div className="col-lg-12 d-flex justify-content-center">
        <div className="pagination-area">
          <nav aria-label="Pagination">
            <ul className="pagination">
              {/* Première page */}
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button 
                  className="page-link" 
                  onClick={() => handlePageChange(1)}
                  aria-label={t("pagination.first", "Première page")}
                >
                  &laquo;&laquo;
                </button>
              </li>

              {/* Page précédente */}
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button 
                  className="page-link" 
                  onClick={() => handlePageChange(currentPage - 1)}
                  aria-label={t("pagination.previous", "Page précédente")}
                >
                  &laquo;
                </button>
              </li>

              {/* Numéros de page */}
              {pageNumbers.map((num) => (
                <li 
                  key={num} 
                  className={`page-item ${currentPage === num ? "active" : ""}`}
                >
                  <button 
                    className="page-link" 
                    onClick={() => handlePageChange(num)}
                  >
                    {num}
                  </button>
                </li>
              ))}

              {/* Page suivante */}
              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button 
                  className="page-link" 
                  onClick={() => handlePageChange(currentPage + 1)}
                  aria-label={t("pagination.next", "Page suivante")}
                >
                  &raquo;
                </button>
              </li>

              {/* Dernière page */}
              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button 
                  className="page-link" 
                  onClick={() => handlePageChange(totalPages)}
                  aria-label={t("pagination.last", "Dernière page")}
                >
                  &raquo;&raquo;
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default PaginatedPage;