const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8001';

export const apiService = {
  analyzeSEMCampaign: async (formData) => {
    try {
      // Helper function to safely parse integers
      const safeParseInt = (value) => {
        const parsed = parseInt(value);
        return isNaN(parsed) ? 0 : parsed;
      };

      // Helper function to handle optional strings
      const safeString = (value) => {
        return value && value.trim() ? value.trim() : null;
      };

      const requestBody = {
        brand_website: formData.brandWebsite,
        competitor_website: safeString(formData.competitorWebsite),
        service_locations: safeString(formData.serviceLocations),
        shopping_budget: safeParseInt(formData.shoppingBudget),
        search_budget: safeParseInt(formData.searchBudget),
        pmax_budget: safeParseInt(formData.pmaxBudget)
      };

      // Debug: Log the request body to console
      console.log('Sending request:', requestBody);

      const response = await fetch(`${API_BASE_URL}/analyze-sem-campaign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        // Try to get error details from response
        const errorDetails = await response.text();
        console.error('Response error:', errorDetails);
        throw new Error(`HTTP error! status: ${response.status} - ${errorDetails}`);
      }

      return await response.json();
    } catch (error) {
      console.error('SEM Analysis API error:', error);
      throw error;
    }
  }
};