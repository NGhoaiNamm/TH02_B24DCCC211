import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios, { AxiosError } from "axios";

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}

interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

interface Student {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

interface LoadingProps {
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ message = "Đang tải..." }) => (
  <div className="loading">{message}</div>
);

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async (): Promise<void> => {
      try {
        setLoading(true);
        const response = await axios.get<Student[]>(
          "https://jsonplaceholder.typicode.com/users"
        );
        setStudents(response.data);
        setLoading(false);
      } catch (err) {
        const error = err as AxiosError;
        setError(error.message || "Không thể tải danh sách sinh viên");
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <Loading message="Đang tải danh sách sinh viên..." />;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="student-list-container">
      <h1>Danh sách sinh viên</h1>
      <ul className="student-list">
        {students.map((student: Student) => (
          <li key={student.id} className="student-item">
            <Link to={`/students/${student.id}`} className="student-link">
              {/* ✅ Sửa từ /student/${student.id} thành /students/${student.id} */}
              <span className="student-name">{student.name}</span>
              <span className="student-email"> - {student.email}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
