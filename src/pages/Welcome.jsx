import { useNavigate, useLocation } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();
  const location = useLocation();
  const nickName = location.state?.nickName || "사용자";

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "5rem auto",
        padding: "2rem",
        textAlign: "center",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
      }}
    >
      <h2 style={{ marginBottom: "1rem", color: "#28a745" }}>
        {nickName}님 환영합니다!
      </h2>

      <p style={{ fontSize: "1.1rem", marginBottom: "2rem" }}>
        로그인에 성공했습니다.
      </p>

      <button
        onClick={() => navigate("/")}
        style={{
          padding: "0.75rem 1.5rem",
          fontSize: "1rem",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        홈으로 이동
      </button>
    </div>
  );
}

export default Welcome;

