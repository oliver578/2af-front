import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useReducer, useRef } from "react";
import { useAuth } from "../../auth/AuthContext";
import LanguageSwitcher from "../language/LanguageSwitcher";
import { useTranslation } from "react-i18next";


const initialState = {
  activeMenu: "",
  menuOpen: false,
  scrollY: 0,
};



function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      if (state.activeMenu === action.payload) {
        return { ...state, activeMenu: "", menuOpen: !state.menuOpen };
      } else {
        return {
          ...state,
          activeMenu: action.payload,
          menuOpen: !state.menuOpen,
        };
      }
    case "HOME_ONE":
      return { ...state, activeMenu: "home-one", menuOpen: !state.menuOpen };
    case "ABOUT":
      return { ...state, activeMenu: "company", menuOpen: !state.menuOpen };
    case "PORTFOLIO":
      return { ...state, activeMenu: "job-list", menuOpen: !state.menuOpen };
    case "BLOG":
      return { ...state, activeMenu: "blog", menuOpen: !state.menuOpen };
    case "PAGES":
      return { ...state, activeMenu: "pages", menuOpen: !state.menuOpen };
    case "CONTACT":
      return { ...state, activeMenu: "contact", menuOpen: !state.menuOpen };
    case "setScrollY":
      return { ...state, scrollY: action.payload };
    default:
      return { ...state };
  }
}

function Header() {
  const { t } = useTranslation();

  const [state, dispatch] = useReducer(reducer, initialState);
  const headerRef = useRef(null);
  const { locale, asPath, pathname, push } = useRouter(); // Utilisation correcte de useRouter
  const {connectedUser, userType} = useAuth();

  const handleScroll = () => {
    const { scrollY } = window;
    dispatch({ type: "setScrollY", payload: scrollY });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleMenu(menuName) {
    dispatch({ type: "TOGGLE", payload: menuName });
  }

  useEffect(() => {
    const burger = document.querySelector(".mobile-menu-btn");
    const nav = document.querySelector(".main-menu");
    const menuClose = document.querySelector(".menu-close-btn");
    
    burger.addEventListener("click", () => {
      nav.classList.add("show-menu");
    });

    menuClose.addEventListener("click", () => {
      nav.classList.remove("show-menu");
    });
  });

  const currentRoute = pathname;

  return (
    <>
      <div className="top-bar3">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12 d-flex align-items-center justify-content-sm-between justify-content-center">
            <div className="header-main-logo d-lg-block d-none">
                <Link legacyBehavior href="/">
                  <a>
                    <img
                      alt="image"
                      className="img-fluid"
                      src="/assets/images/header-logo2af.png"
                      width={80}
                      height={40}
                    />
                  </a>
                </Link>
              </div>
              <div className="top-bar-right">
                <div className="language-select">
                  <LanguageSwitcher />
                </div>
                <div className="social-area">
                  <ul>
                    <li>
                      <a href="https://www.facebook.com/">
                        <i className="bx bxl-facebook" />
                      </a>
                    </li>
                    <li>
                      <a href="https://twitter.com/">
                        <i className="bx bxl-twitter" />
                      </a>
                    </li>
                    <li>
                      <a href="https://www.linkedin.com/">
                        <i className="bx bxl-linkedin" />
                      </a>
                    </li>
                    <li>
                      <a href="https://www.instagram.com/">
                        <i className="bx bxl-instagram" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={
          state.scrollY > 120
            ? "header-area style-4 sticky"
            : "header-area style-4"
        }
      >
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <div className="menu-area">
                <div className="header-logo">
                  <Link legacyBehavior href="/">
                    <a>
                      <img
                        alt="image"
                        className="img-fluid"
                        src="/assets/images/header-logo2af.png"
                        width={80}
                        height={40}
                      />
                    </a>
                  </Link>
                </div>
                <div className="main-menu">
                  <div className="mobile-logo-area d-lg-none d-flex justify-content-between align-items-center">
                    <div className="mobile-logo-wrap">
                      <Link legacyBehavior href="/">
                        <a>
                          <img
                            alt="image"
                            src="/assets/images/header-logo2af.png"
                            width={80}
                            height={40}
                          />
                        </a>
                      </Link>
                    </div>
                    <div className="menu-close-btn">
                      <i className="bi bi-x-lg" />
                    </div>
                  </div>

                  <ul className="menu-list">
                  <li className="menu-item-as-children">
                    <Link legacyBehavior href="/">
                      <a className={currentRoute === "/index" ? "active" : ""}>{t('header.home')}</a>
                    </Link>
                  </li>
                  <li>
                    <Link legacyBehavior href="/job-listing1">
                      <a>{t('header.jobs')}</a>
                    </Link>
                  </li>
                
                  <li>
                  <Link legacyBehavior href="/contact">
                    <a>{t('header.contact')}</a>
                  </Link>
                  </li>
                  </ul>
                  <div className="for-mobile-menu d-lg-none d-block">
                    <div className="sign-in-btn mb-25">
                      {connectedUser ? <Link legacyBehavior href={userType === 'Candidate' ? '/candidates-dashboard/dashboard' : (userType === 'Company' ? '/company/company-dashboard' : '/')}><span  className="primry-btn-1 lg-btn">{t('header.myAccount')}</span></Link> : <Link legacyBehavior href="/login">
                        <a className="primry-btn-1 lg-btn">
                          <svg
                            width={15}
                            height={15}
                            viewBox="0 0 15 15"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M12.8033 2.19669C11.3868 0.780144 9.50329 0 7.5 0C5.49671 0 3.61324 0.780144 2.19669 2.19669C0.780144 3.61324 0 5.49671 0 7.5C0 9.50329 0.780144 11.3868 2.19669 12.8033C3.61324 14.2199 5.49671 15 7.5 15C9.50329 15 11.3868 14.2199 12.8033 12.8033C14.2199 11.3868 15 9.50329 15 7.5C15 5.49671 14.2199 3.61324 12.8033 2.19669ZM3.25504 12.5771C3.50269 10.4462 5.33478 8.80096 7.5 8.80096C8.64143 8.80096 9.71478 9.24568 10.5222 10.0529C11.2042 10.7351 11.6344 11.6258 11.7451 12.5769C10.5949 13.5402 9.11407 14.1211 7.5 14.1211C5.88593 14.1211 4.40517 13.5403 3.25504 12.5771ZM7.5 7.89574C6.24401 7.89574 5.22205 6.87378 5.22205 5.61779C5.22205 4.36169 6.24401 3.33984 7.5 3.33984C8.75599 3.33984 9.77795 4.36169 9.77795 5.61779C9.77795 6.87378 8.75599 7.89574 7.5 7.89574ZM12.5015 11.834C12.2776 10.9311 11.8105 10.0985 11.1436 9.43153C10.6034 8.89137 9.96437 8.48614 9.26743 8.23219C10.1052 7.66399 10.6569 6.70406 10.6569 5.61779C10.6569 3.87714 9.24065 2.46094 7.5 2.46094C5.75935 2.46094 4.34315 3.87714 4.34315 5.61779C4.34315 6.70464 4.89521 7.66491 5.73372 8.23299C5.09251 8.46668 4.49913 8.82797 3.98861 9.30359C3.24932 9.99207 2.73594 10.8699 2.4979 11.8333C1.48979 10.6712 0.878906 9.15562 0.878906 7.5C0.878906 3.84911 3.84911 0.878906 7.5 0.878906C11.1509 0.878906 14.1211 3.84911 14.1211 7.5C14.1211 9.15596 13.51 10.6718 12.5015 11.834Z" />
                          </svg>
                          {t('header.login')}
                        </a>
                      </Link>}
                      
                    </div>
                  
                    <div className="social-area">
                      <ul>
                        <li>
                          <a href="https://www.facebook.com/">
                            <i className="bx bxl-facebook" />
                          </a>
                        </li>
                        <li>
                          <a href="https://twitter.com/">
                            <i className="bx bxl-twitter" />
                          </a>
                        </li>
                        <li>
                          <a href="https://www.linkedin.com/">
                            <i className="bx bxl-linkedin" />
                          </a>
                        </li>
                        <li>
                          <a href="https://www.instagram.com/">
                            <i className="bx bxl-instagram" />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="header-main-logo d-xl-block d-none">
                  <Link legacyBehavior href="/">
                    <a>
                      <img
                        alt="image"
                        className="img-fluid"
                        src="/assets/images/header-logo2af.png"
                        width={80}
                        height={40}
                      />
                    </a>
                  </Link>
                </div>
                <div className="nav-right d-flex jsutify-content-end align-items-center">
                  <ul>
                    <li className="d-md-flex d-none">
                      <div className="sign-in-btn">
                      {connectedUser ? <Link legacyBehavior href={userType === 'Candidate' ? '/candidates-dashboard/dashboard' : (userType === 'Company' ? '/company/company-dashboard' : '/')}><span  className="primry-btn-1 lg-btn">{t('header.myAccount')}</span></Link> : <Link legacyBehavior href="/login">
                        <a className="primry-btn-1 lg-btn">
                          <svg
                            width={15}
                            height={15}
                            viewBox="0 0 15 15"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M12.8033 2.19669C11.3868 0.780144 9.50329 0 7.5 0C5.49671 0 3.61324 0.780144 2.19669 2.19669C0.780144 3.61324 0 5.49671 0 7.5C0 9.50329 0.780144 11.3868 2.19669 12.8033C3.61324 14.2199 5.49671 15 7.5 15C9.50329 15 11.3868 14.2199 12.8033 12.8033C14.2199 11.3868 15 9.50329 15 7.5C15 5.49671 14.2199 3.61324 12.8033 2.19669ZM3.25504 12.5771C3.50269 10.4462 5.33478 8.80096 7.5 8.80096C8.64143 8.80096 9.71478 9.24568 10.5222 10.0529C11.2042 10.7351 11.6344 11.6258 11.7451 12.5769C10.5949 13.5402 9.11407 14.1211 7.5 14.1211C5.88593 14.1211 4.40517 13.5403 3.25504 12.5771ZM7.5 7.89574C6.24401 7.89574 5.22205 6.87378 5.22205 5.61779C5.22205 4.36169 6.24401 3.33984 7.5 3.33984C8.75599 3.33984 9.77795 4.36169 9.77795 5.61779C9.77795 6.87378 8.75599 7.89574 7.5 7.89574ZM12.5015 11.834C12.2776 10.9311 11.8105 10.0985 11.1436 9.43153C10.6034 8.89137 9.96437 8.48614 9.26743 8.23219C10.1052 7.66399 10.6569 6.70406 10.6569 5.61779C10.6569 3.87714 9.24065 2.46094 7.5 2.46094C5.75935 2.46094 4.34315 3.87714 4.34315 5.61779C4.34315 6.70464 4.89521 7.66491 5.73372 8.23299C5.09251 8.46668 4.49913 8.82797 3.98861 9.30359C3.24932 9.99207 2.73594 10.8699 2.4979 11.8333C1.48979 10.6712 0.878906 9.15562 0.878906 7.5C0.878906 3.84911 3.84911 0.878906 7.5 0.878906C11.1509 0.878906 14.1211 3.84911 14.1211 7.5C14.1211 9.15596 13.51 10.6718 12.5015 11.834Z" />
                          </svg>
                          {t('header.login')}
                        </a>
                      </Link>}
                      </div>
                      </li>
                      
                      <li className="d-md-flex d-none">
                      <div className="sign-in-btn">
                      {!connectedUser ? <Link legacyBehavior href="/register">
                        <a className="primry-btn-1 lg-btn">
                          <svg
                            width={15}
                            height={15}
                            viewBox="0 0 15 15"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M12.8033 2.19669C11.3868 0.780144 9.50329 0 7.5 0C5.49671 0 3.61324 0.780144 2.19669 2.19669C0.780144 3.61324 0 5.49671 0 7.5C0 9.50329 0.780144 11.3868 2.19669 12.8033C3.61324 14.2199 5.49671 15 7.5 15C9.50329 15 11.3868 14.2199 12.8033 12.8033C14.2199 11.3868 15 9.50329 15 7.5C15 5.49671 14.2199 3.61324 12.8033 2.19669ZM3.25504 12.5771C3.50269 10.4462 5.33478 8.80096 7.5 8.80096C8.64143 8.80096 9.71478 9.24568 10.5222 10.0529C11.2042 10.7351 11.6344 11.6258 11.7451 12.5769C10.5949 13.5402 9.11407 14.1211 7.5 14.1211C5.88593 14.1211 4.40517 13.5403 3.25504 12.5771ZM7.5 7.89574C6.24401 7.89574 5.22205 6.87378 5.22205 5.61779C5.22205 4.36169 6.24401 3.33984 7.5 3.33984C8.75599 3.33984 9.77795 4.36169 9.77795 5.61779C9.77795 6.87378 8.75599 7.89574 7.5 7.89574ZM12.5015 11.834C12.2776 10.9311 11.8105 10.0985 11.1436 9.43153C10.6034 8.89137 9.96437 8.48614 9.26743 8.23219C10.1052 7.66399 10.6569 6.70406 10.6569 5.61779C10.6569 3.87714 9.24065 2.46094 7.5 2.46094C5.75935 2.46094 4.34315 3.87714 4.34315 5.61779C4.34315 6.70464 4.89521 7.66491 5.73372 8.23299C5.09251 8.46668 4.49913 8.82797 3.98861 9.30359C3.24932 9.99207 2.73594 10.8699 2.4979 11.8333C1.48979 10.6712 0.878906 9.15562 0.878906 7.5C0.878906 3.84911 3.84911 0.878906 7.5 0.878906C11.1509 0.878906 14.1211 3.84911 14.1211 7.5C14.1211 9.15596 13.51 10.6718 12.5015 11.834Z" />
                          </svg>
                         {t('header.register')}
                        </a>
                      </Link>: ""}
                      </div>
                      
                      
                    </li>
                  </ul>
                  <div className="sidebar-button mobile-menu-btn ">
                    <i className="bi bi-list" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
