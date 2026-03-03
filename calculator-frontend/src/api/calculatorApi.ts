import axiosClient from "./axiosClient";

export const calculate = async (expression: string) => {
  const response = await axiosClient.post("/api/calculate", {
    expression
  });

  return response.data;
};

export const getHistory = async () => {
  const response = await axiosClient.get("/api/calculate/history");

  return response.data;
};
