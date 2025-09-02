import Link from "next/link";
import React, { useEffect, useState } from "react";


function Home2Article() {
  const [post, setPost] = useState ([]);

  useEffect(() => {
      setPost([
        {
          id: 1,
          category: "Médical",
          image: "assets/images/blog/blog-img-07.png",
          date: "June 15, 2025",
          author: "Mr. Rakhab",
          title: "Soyez Confiants dans vos Rêves & Luttez pour les Réaliser.",
          links: {
            category: "/blog-grid",
            details: "/blog-details"
          }
        },
        {
          id: 2,
          category: "UI/UX",
          image: "assets/images/blog/blog-img-08.png",
          date: "September 02, 2025",
          author: "Mr. Rakhab",
          title: "Il existe de nombreuses ressources dans le domaine du design UI/UX.",
          links: {
            category: "/blog-grid",
            details: "/blog-details"
          }
        },
        {
          id: 3,
          category: "Technology",
          image: "assets/images/blog/blog-img-09.png",
          date: "October 02, 2024",
          author: "Mr. Rakhab",
          title: "Technologie actuelle pour améliorer & développer vos idées.",
          links: {
            category: "/blog-grid",
            details: "/blog-details"
          }
        }
      ]);
    }, []);

  return (
    <div className="home2-recent-article-area mb-120">
      <div className="container">
        <div className="row mb-60">
          <div className="col-12 d-flex justify-content-center">
            <div className="section-title1 text-center">
              <h2>
                Articles <span>Récent</span>
              </h2>
              <p>
              Choisissez le métier tendance de vos rêves &amp; construisez un avenir radieux.
              </p>
            </div>
          </div>
        </div>
        <div className="row gy-5 justify-content-center">
        {post.length > 0 ? (
        post.map((blog) => (
          <div className="col-lg-4 col-md-6">
            <div className="recent-article-wrrap">
              <div className="recent-article-img">
                <img
                  className="img-fluid"
                  src={blog.image}
                  alt=""
                />
                <div className="tag">
                  <Link legacyBehavior href="/blog-grid">
                    <a className="primry-btn-2">{blog.category}</a>
                  </Link>
                </div>
              </div>
              <div className="recent-article-content">
                <div className="recent-article-meta">
                  <ul>
                    <li>
                      <Link legacyBehavior href="/blog-grid">
                        <a>
                          <img src="/assets/images/icon/calender2.svg" alt="" />
                          {blog.date}
                        </a>
                      </Link>
                    </li>
                    <li>
                      <Link legacyBehavior href="/blog-grid">
                        <a>
                          <img src="/assets/images/icon/user-2.svg" alt="" />
                          {blog.author}
                        </a>
                      </Link>
                    </li>
                  </ul>
                </div>
                <h4>
                  <Link legacyBehavior href="/blog-details">
                    <a>{blog.title}</a>
                  </Link>
                </h4>
              </div>
            </div>
          </div>))
          ) : (
            <p>Pas d'articles disponible.</p>
          )}    
        </div>
      </div>
    </div>
  );
}

export default Home2Article;
