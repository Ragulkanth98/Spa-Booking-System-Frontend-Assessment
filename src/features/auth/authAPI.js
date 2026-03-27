import apiClient from "../../services/apiClient";

export const loginAPI = async () => {
  const payload = {
    email: "react@hipster-inc.com",
    password: "React@123",
    key_pass: "07ba959153fe7eec778361bf42079439",
  };

  console.log("LOGIN PAYLOAD:", payload);

  const response = await apiClient.post("/login", payload);

  console.log("LOGIN RESPONSE FULL:", response.data);
  console.log(
    "LOGIN RESPONSE STRING:",
    JSON.stringify(response.data, null, 2)
  );

  return response.data;
};