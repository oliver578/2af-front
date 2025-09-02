import Link from "next/link";
import React from "react";
import Layout from "../layout/Layout";

function ActivationFailedPage() {
  return (
    <Layout>
      <div className="error-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="error-wrapper">
                <div className="error-content-area text-center">
                  <h2>Échec de l’activation</h2>
                  <p>Le lien d’activation est invalide ou a déjà été utilisé.</p>
                  <div className="error-btn">
                    <Link legacyBehavior href="/contact">
                      <a className="primry-btn-2 lg-btn">Contacter le support</a>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ActivationFailedPage;
