import Link from "next/link";
import React from "react";

function Plan() {
  return (
    <div className="col-lg-12">
      <div className="table-wrapper2">
        <div className="title-and-btn">
          <div className="title">
            <h4>Planifications &amp; factures:</h4>
          </div>
          <div className="job-post-btn">
            <Link legacyBehavior href="/job-post/0">
              <a className="primry-btn-2">Mettre à niveau</a>
            </Link>
          </div>
        </div>
        <table className="eg-table table plan-invoice-table mb-0">
          <thead>
            <tr>
              <th>(#) Numero</th>
              <th>Date</th>
              <th>Forfait</th>
              <th>Montant</th>
              <th>Mode de paiement</th>
              <th>Statut de paiement</th>
            </tr>
          </thead>
          <tbody>
            <tr className="style-2">
              <td data-label="(#) Number">#83c8h9s88ee4</td>
              <td data-label="Date">02/01/2025</td>
              <td data-label="Package">
                <button className="eg-btn light-sky-btn">Default</button>
              </td>
              <td data-label="Amount">$720</td>
              <td data-label="Payment Through">paiement en ligne</td>
              <td data-label="Payment Status">
                <button className="status yellow-color">
                  En attente <i className="bi bi-download" />
                </button>
              </td>
            </tr>
            <tr className="style-2">
              <td data-label="(#) Number">#837bg73j833k3</td>
              <td data-label="Date">07/01/2024</td>
              <td data-label="Package">
                <button className="eg-btn light-sky-btn">Default</button>
              </td>
              <td data-label="Amount">$1000</td>
              <td data-label="Payment Through">paiement en ligne</td>
              <td data-label="Payment Status">
                <button className="status red-color">
                  Non payé <i className="bi bi-download" />
                </button>
              </td>
            </tr>
            <tr className="style-2">
              <td data-label="(#) Number">#83c8h9s88ee4</td>
              <td data-label="Date">03/01/2023</td>
              <td data-label="Package">
                <button className="eg-btn light-sky-btn">Default</button>
              </td>
              <td data-label="Amount">$720</td>
              <td data-label="Payment Through">paiement en ligne</td>
              <td data-label="Payment Status">
                <button className="status green-color">
                  Frais payés <i className="bi bi-download" />
                </button>
              </td>
            </tr>
            <tr className="style-2">
              <td data-label="(#) Number">#83c8h9s88ee4</td>
              <td data-label="Date">03/01/2022</td>
              <td data-label="Package">
                <button className="eg-btn light-sky-btn">Default</button>
              </td>
              <td data-label="Amount">$720</td>
              <td data-label="Payment Through">paiement en ligne</td>
              <td data-label="Payment Status">
                <button className="status green-color">
                  Frais payés <i className="bi bi-download" />
                </button>
              </td>
            </tr>
            <tr className="style-2">
              <td data-label="(#) Number">#83c8h9s88ee4</td>
              <td data-label="Date">26/01/2025</td>
              <td data-label="Package">
                <button className="eg-btn light-sky-btn">Default</button>
              </td>
              <td data-label="Amount">$720</td>
              <td data-label="Payment Through">paiement en ligne</td>
              <td data-label="Payment Status">
                <button className="status yellow-color">
                  En attente <i className="bi bi-download" />
                </button>
              </td>
            </tr>
            <tr className="style-2">
              <td data-label="(#) Number">#83c8h9s88ee4</td>
              <td data-label="Date">28/02/2025</td>
              <td data-label="Package">
                <button className="eg-btn light-sky-btn">Default</button>
              </td>
              <td data-label="Amount">$720</td>
              <td data-label="Payment Through">paiement en ligne</td>
              <td data-label="Payment Status">
                <button className="status yellow-color">
                  En attente <i className="bi bi-download" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="pagination-table-info">
          <div className="table-info">
            <span>Résultats affichés 06 </span>
          </div>
          <div className="pagination-area">
            <nav aria-label="...">
              <ul className="pagination">
                <li className="page-item disabled">
                  <a className="page-link" href="#" tabIndex={-1} />
                </li>
                <li className="page-item active" aria-current="page">
                  <a className="page-link" href="#">
                    01
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    02
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    03
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#" />
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Plan;
