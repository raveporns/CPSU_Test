import React, { useEffect, useState } from "react";
import "../css/news_detail.css";
import { Link } from "react-router-dom";
import Headers from "../component/header";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import mockNews from "../mockup_data/news";

function News() {
  const [news, setNews] = useState([]);
  const [activeTab, setActiveTab] = useState("all");

  const newsTypes = [
    { type_id: "all", type_name: "ข่าวทั้งหมด" },
    { type_id: 1, type_name: "ข่าวประชาสัมพันธ์" },
    { type_id: 2, type_name: "ทุนการศึกษา" },
    { type_id: 3, type_name: "รางวัลที่ได้รับ" },
    { type_id: 4, type_name: "กิจกรรมของภาควิชา" },
  ];

  useEffect(() => {
    setNews(mockNews);
  }, []);

  const filteredNews =
    activeTab === "all"
      ? news
      : news.filter((item) => item.type_id === activeTab);

  return (
    <>
      <Headers />
      <Navbar />

      <div className="container text-center py-4">
        <div className="row mb-4">
          <div className="col">
            {/* Tabs */}
            <ul className="nav nav-tabs justify-content-center">
              {newsTypes.map((type) => (
                <li className="nav-item" key={type.type_id}>
                  <button
                    className={`nav-link ${
                      activeTab === type.type_id ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(type.type_id)}
                  >
                    {type.type_name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* List */}
        <div className="row row-cols-1 row-cols-md-4 g-4">
          {filteredNews.length === 0 && (
            <p className="text-center">ไม่มีข่าวในหมวดนี้</p>
          )}

          {filteredNews.map((item) => (
            <div className="col" key={item.news_id}>
              <Link
                to={`/news/${item.news_id}`}
                className="text-decoration-none"
              >
                <div className="card h-100">
                  <img
                    src={
                      item.images?.length > 0
                        ? item.images[0].file_image
                        : "/images/news.png"
                    }
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                  </div>

                  <div className="card-footer">
                    <small className="text-muted">
                      {new Date(item.created_at).toLocaleString("th-TH", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </small>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default News;
