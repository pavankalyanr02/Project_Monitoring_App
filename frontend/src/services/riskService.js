import api from "./api";

export const getRiskAnalysis = async () => {
  const response = await api.get("/risks");
  return response.data;
};

export const getProjectRisks = async (projectId) => {
  const response = await api.get(`/risks/project/${projectId}`);
  return response.data;
};

export const createRisk = async (riskData) => {
  const response = await api.post("/risks", riskData);
  return response.data;
};

export const updateRisk = async (id, riskData) => {
  const response = await api.put(`/risks/${id}`, riskData);
  return response.data;
};

export const deleteRisk = async (id) => {
  const response = await api.delete(`/risks/${id}`);
  return response.data;
};