import Link from "next/link";
import React from "react";
import Layout from "../layout/Layout";

function ActivationSuccessPage() {
  return (
    <Layout>
      <div className="error-page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="error-wrapper">
                <div className="error-content-area text-center">
                  <h2>Compte activé avec succès !</h2>
                  <p>Votre compte a été activé. Vous pouvez maintenant vous connecter.</p>
                  <div className="error-btn">
                    <Link legacyBehavior href="/login">
                      <a className="primry-btn-2 lg-btn">Aller à la page de connexion</a>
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

export default ActivationSuccessPage;
