import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        setStudent(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Không tìm thấy sinh viên");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Đang tải...</p>;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  if (!student) return <p style={{ textAlign: "center" }}>Không có dữ liệu</p>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Chi tiết sinh viên</h2>
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <p>
          <strong>Tên:</strong> {student.name}
        </p>
        <p>
          <strong>Email:</strong> {student.email}
        </p>
        <p>
          <strong>Điện thoại:</strong> {student.phone}
        </p>
        <p>
          <strong>Website:</strong> {student.website}
        </p>
      </div>
      <div style={{ marginTop: "20px" }}>
        <Link
          to="/students"
          style={{
            textDecoration: "none",
            color: "#fff",
            backgroundColor: "#007bff",
            padding: "10px 20px",
            borderRadius: "5px",
            display: "inline-block",
          }}
        >
          ← Quay lại danh sách
        </Link>
      </div>
    </div>
  );
};

export default StudentDetail;
