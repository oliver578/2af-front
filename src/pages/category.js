import React, { useEffect, useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import Layout from "../layout/Layout";
import SectorBox from "../components/category/SectorBox";
import axiosPublic from "../auth/AxiosPublic";
import { useTranslation } from "react-i18next";
import PaginatedTable from "../components/pagination/PaginatedTable";

function Category() {
  const { t } = useTranslation();
  const [sectorList, setSectorList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Configuration d'affichage
  const itemsPerPage = 20;
  const maxPagesToShow = 5;

  useEffect(() => {
    getSectors();
  }, [currentPage]);

  const getSectors = async () => {
    setIsLoading(true);
    try {
      const response = await axiosPublic.get('sectors/job-count', {
        params: {
          page: currentPage - 1,
          size: itemsPerPage,
          sortField: "label",
          sortDirection: "asc",
        },
      });

      console.log("📩 Réponse reçue :", response.data);
      
      // Vérifier si la réponse est un tableau direct ou un objet de pagination
      if (Array.isArray(response.data)) {
        // Si c'est un tableau direct, l'utiliser comme liste de secteurs
        setSectorList(response.data);
        setTotalItems(response.data.length);
      } else if (response.data && Array.isArray(response.data.content)) {
        // Si c'est un objet paginé, utiliser son contenu
        setSectorList(response.data.content);
        setTotalItems(response.data.totalElements || 0);
      } else {
        console.error("❌ Format de réponse inattendu:", response.data);
        setSectorList([]);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("❌ Erreur lors de la récupération des secteurs:", error);
      setSectorList([]);
      setTotalItems(0);
    } finally {
      setIsLoading(false);
    }
  };

  // Gestion manuelle de la pagination côté client si nécessaire
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
  
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <Layout>
      <Breadcrumb pageName="Secteurs d'emploi" pageTitle="Secteurs d'emploi" />
      <div className="category-listing-area pt-120 mb-120">
        <div className="container">
          <div className="row g-lg-4">
            <div className="col-lg-12">
              <div className="row g-4 mb-25">
                <div className="col-md-12 d-flex align-items-center">
                  <p className="show-item">
                    Liste de {totalItems} secteurs d'emplois - Page {currentPage} sur {totalPages || 1}
                  </p>
                </div>
              </div>

              {!isLoading && sectorList.length > 0 && (
                <div className="row row-cols-xxl-5 row-cols-xl-4 row-cols-md-3 row-cols-sm-2 row-cols-1 g-3 cf justify-content-center mb-70">
                  {sectorList.map((s) => (
                    <SectorBox key={s.id} sector={s} />
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <PaginatedTable
                  currentPage={currentPage}
                  pageNumbers={pageNumbers}
                  totalPages={totalPages}
                  setCurrentPage={setCurrentPage}
                  onPageChange={handlePageChange}
                  className="mt-30"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Category;