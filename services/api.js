const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const apiService = {
  analyzeSEMCampaign: async (formData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/analyze-sem-campaign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          brand_website: formData.brandWebsite,
          competitor_website: formData.competitorWebsite,
          service_locations: formData.serviceLocations,
          shopping_budget: parseInt(formData.shoppingBudget),
          search_budget: parseInt(formData.searchBudget),
          pmax_budget: parseInt(formData.pmaxBudget)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('SEM Analysis API error:', error);
      throw error;
    }
  }
};