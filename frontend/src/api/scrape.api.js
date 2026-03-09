import api from "./axios";

export const scrapeWebsite = async (url) => {
  try {
    const response = await api.post("/scrape/scrape", {
      url: url,
    });

    return response.data;
  } catch (error) {
    console.error("Scrape API Error:", error);
    throw error;
  }
};