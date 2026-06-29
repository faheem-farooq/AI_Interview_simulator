import axios from "axios";

export function getErrorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data as { detail?: string; message?: string } | undefined;
    return responseData?.detail || responseData?.message || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}