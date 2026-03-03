import axiosClient from "./axiosClient";

export const calculate = async (
  a: number,
  b: number,
  operator: string
) => {
  const response = await axiosClient.post("/api/calculate", {
    a,
    b,
    operator
  });

  return response.data;
};

export const getHistory = async () => {
  const response = await axiosClient.get("/api/calculate/history");

  return response.data;
};
