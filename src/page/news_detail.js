import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Headers from "../component/header";
import Navbar from "../component/navbar";
import Footer from "../component/footer";
import "../css/news_detail.css";
import mockNews from "../mockup_data/news";

const NewsDetail = () => {
  const { news_id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsDetail = () => {
      // แปลง news_id จาก string → number
      const id = parseInt(news_id);

      // หา news จาก mock
      const foundNews = mockNews.find((n) => n.news_id === id);

      setNews(foundNews || null);
      setLoading(false);
    };

    fetchNewsDetail();
  }, [news_id]);

  if (loading) return <p className="text-center mt-5">กำลังโหลด...</p>;
  if (!news) return <p className="text-center mt-5">ไม่พบข่าวที่ต้องการ</p>;

  return (
    <>
      <Headers />
      <Navbar />

      <div className="container py-5">
        <h4>ข่าวสาร</h4>
        <div className="row justify-content-center">
          <div className="col-md-10">
            <h2 className="mb-4">{news.title}</h2>
            <p className="text-muted">
              เผยแพร่เมื่อ{" "}
              {new Date(news.created_at).toLocaleString("th-TH", {
                dateStyle: "long",
                timeStyle: "short",
              })}
            </p>

            {news.images && news.images.length > 1 && (
              <div
                id="newsCarousel"
                className="carousel slide mb-4"
                data-bs-ride="carousel"
              >
                <div className="carousel-inner">
                  {news.images.map((image, index) => (
                    <div
                      className={`carousel-item ${index === 0 ? "active" : ""}`}
                      key={index}
                    >
                      <img
                        src={image.file_image}
                        className="d-block w-100 carousel-img"
                        alt={`News Image ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#newsCarousel"
                  data-bs-slide="prev"
                >
                  <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Previous</span>
                </button>

                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#newsCarousel"
                  data-bs-slide="next"
                >
                  <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                  ></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            )}

            {/* รูปเดียว */}
            {news.images && news.images.length === 1 && (
              <img
                src={news.images[0].file_image}
                alt={news.title}
                className="img-fluid rounded mb-4 single-img"
              />
            )}

            {/* เนื้อหาข่าว */}
            <div className="news-content">
              <p>{news.content || "ไม่มีเนื้อหาข่าวเพิ่มเติม"}</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default NewsDetail;
