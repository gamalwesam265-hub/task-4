 import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function App() {
  const products = [
    { id: 1, title: "Product 1", desc: "Description of product 1", img: "https://picsum.photos/id/1015/600/400" },
    { id: 2, title: "Product 2", desc: "Description of product 2", img: "https://picsum.photos/id/1016/600/400" },
    { id: 3, title: "Product 3", desc: "Description of product 3", img: "https://picsum.photos/id/1018/600/400" },
    { id: 4, title: "Product 4", desc: "Description of product 4", img: "https://picsum.photos/id/1020/600/400" },
    { id: 5, title: "Product 5", desc: "Description of product 5", img: "https://picsum.photos/id/1021/600/400" }
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", padding: "40px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", background: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        
        <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "30px", textAlign: "center" }}>
          Products
        </h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          spaceBetween={20}
          slidesPerView={3}
          breakpoints={{
            0: { slidesPerView: 1 },     
            768: { slidesPerView: 2 },   
            1024: { slidesPerView: 3 }   
          }}
        >
          {products.map((p) => (
            <SwiperSlide key={p.id}>
              <div style={{
                background: "#fff",
                borderRadius: "12px",
                padding: "16px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                textAlign: "center"
              }}>
                <img
                  src={p.img}
                  alt={p.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "12px"
                  }}
                />
                <h3 style={{ margin: "8px 0", fontSize: "18px", color: "#111" }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: "14px", color: "#555" }}>{p.desc}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
