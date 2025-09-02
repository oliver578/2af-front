import { useState, useEffect } from "react";
import axios from "axios";

const PaginatedTable = ({ currentPage, pageNumbers,totalPages ,setCurrentPage }) => {
 
   // Fonction pour changer de page
 const handlePageChange = (newPage) => {
  if (newPage >= 1 && newPage <= totalPages) {
    setCurrentPage(newPage);
  }
};

 


  return (
    <div>
       {/* Pagination dynamique */}
       <div className="row">
                <div className="col-lg-12 d-flex justify-content-center">
                  <div className="pagination-area">
                    <nav aria-label="Pagination">
                      <ul className="pagination">
                        {/* Flèche gauche */}
                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                          <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                            &laquo;
                          </button>
                        </li>

                        {/* Affichage des numéros de page (max 5) */}
                        {pageNumbers.map((num) => (
                          <li key={num} className={`page-item ${currentPage === num ? "active" : ""}`}>
                            <button className="page-link" onClick={() => handlePageChange(num)}>
                              {num}
                            </button>
                          </li>
                        ))}

                        {/* Flèche droite */}
                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                          <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                            &raquo;
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
    </div>
  );
};

export default PaginatedTable;
