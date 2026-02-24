"use client";

import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import axios from "axios";

type UserProps = {
  id: string;
};

function User({ id }: UserProps) {
  const { data, error, isFetching } = useSuspenseQuery({
    queryKey: ["user", id],
    queryFn: async ({ queryKey }) => {
      const response = await axios.get(`/api/user?id=${queryKey[1]}`);
      return response.data;
    },
    retry: false, // ปิดการ retry อัตโนมัติเมื่อเกิด error
  });

  if (error && !isFetching) {
    return <div style={{ color: "red" }}>เกิดข้อผิดพลาด: {error.message}</div>;
  }

  return (
    <div>
      User ID: {id}
      <div
        style={{
          marginTop: "1rem",
          display: error && !isFetching ? "none" : "block",
        }}
      >
        <p>Name: {data?.name}</p>
        <p>Email: {data?.email}</p>
        <p>Phone: {data?.phone}</p>
      </div>
    </div>
  );
}

export default User;
