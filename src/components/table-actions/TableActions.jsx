import React from 'react';

const TableActions = () => {
  return (
    <div className="table-filter-area mb-30">
      <form>
        <div className="form-wrap">
          <div className="form-inner">
            <h6>Télécharger:</h6>
            <div className="button-wrap">
              <ul>
                <li>
                  <a href="#" download>
                    <button>
                      <img
                        src="/assets/images/icon/excle.svg"
                        alt=""
                      />
                    </button>
                  </a>
                </li>
                <li>
                  <a href="#" download>
                    <button>
                      <img
                        src="/assets/images/icon/docs.svg"
                        alt=""
                      />
                    </button>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* <div className="form-wrap">
          <div className="form-inner">
            <div className="select-area">
              <select className="select1">
                <option>Candidatures correspondants</option>
                <option>PHP Developer</option>
                <option>Receptionist</option>
                <option>React Developer</option>
              </select>
            </div>
          </div>
        </div> */}
        {/* <div className="form-wrap">
          <div className="form-inner">
            <p>Vues par page</p>
            <div className="select-area">
              <select className="select1">
                <option>05</option>
                <option>10</option>
                <option>15</option>
                <option>20</option>
              </select>
            </div>
          </div>
        </div> */}
      </form>
    </div>
  );
};

export default TableActions;