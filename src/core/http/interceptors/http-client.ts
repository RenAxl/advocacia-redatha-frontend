import axios from "axios";
import { notificationService } from "../../error/services/notification.service";

interface ApiError {
  message?: string;
  error?: string;
  errors?: { fieldName?: string; message: string }[];
}

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 30000,
});

httpClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isCancel(error)) {
      let detail = "Não foi possível concluir a operação.";
      if (axios.isAxiosError<ApiError>(error)) {
        let data = error.response?.data;
        if (data instanceof Blob) {
          try {
            data = JSON.parse(await data.text()) as ApiError;
          } catch {
            data = undefined;
          }
        }
        detail = error.response?.status === 401
          ? "A API exige autenticação para acessar estes dados (HTTP 401)."
          : error.response?.status === 403
          ? "Você não tem permissão para realizar esta operação (HTTP 403)."
          :
          data?.errors?.map((item) => item.message).join("\n") ||
          data?.message ||
          data?.error ||
          (error.response
            ? `Não foi possível concluir a operação (HTTP ${error.response.status}).`
            : "Não foi possível conectar à API. Verifique se o backend está em execução.");
      }
      notificationService.add({ severity: "error", summary: "Erro", detail });
    }
    return Promise.reject(error);
  },
);
