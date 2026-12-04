const getApiError = (error, fallback = "Something went wrong") => {
  const message = error.response?.data?.message;

  if (message && typeof message === "object") {
    return Object.values(message)[0] || fallback;
  }

  return message || error.message || fallback;
};

export default getApiError;
