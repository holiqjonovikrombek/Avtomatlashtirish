import React from "react";

export default function DefaultSection({ name }) {
  const title = name ? String(name).charAt(0).toUpperCase() + String(name).slice(1) : "Xush kelibsiz";

  return (
    <section style={{ width: "100%" }}>
      <div
        style={{
          padding: 28,
          borderRadius: 12,
          background: "#fff",
          boxShadow: "0 6px 18px rgba(15,15,15,0.06)",
          minHeight: 240,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#555",
        }}
      >
        <h2 style={{ margin: 0, fontSize: 22 }}>{title}</h2>

        {name ? (
          <p style={{ marginTop: 10, color: "#777", maxWidth: 720 }}>
            Ushbu bo'lim uchun hozircha maxsus content mavjud emas. Agar bu bo'limdan foydalanmoqchi bo'lsangiz,
            yangi ma'lumot qo'shishingiz yoki serverdan ma'lumot yuklashni sozlashingiz mumkin.
          </p>
        ) : (
          <>
         

            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            

              <button
                onClick={() => {
                  // yordam yoki dokumentatsiyaga yo'naltirish
                  console.log("Help clicked");
                }}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.08)",
                  background: "#ffb400",
                  color: "#111",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Qo'llanma
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}