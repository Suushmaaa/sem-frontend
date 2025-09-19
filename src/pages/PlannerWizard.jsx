import React, { useState } from 'react';
import { apiService } from '../services/api';

function PlannerWizard() {
  const [formData, setFormData] = useState({
    brandWebsite: '',
    competitorWebsite: '',
    serviceLocations: '',
    shoppingBudget: 5000,
    searchBudget: 5000,
    pmaxBudget: 5000
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const results = await apiService.analyzeSEMCampaign(formData);
      
      // Store results and navigate to results page
      localStorage.setItem('semResults', JSON.stringify(results));
      window.location.href = '/results';
      
    } catch (err) {
      setError('Analysis failed. Please check your inputs and try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h2>Analyzing Your SEM Strategy...</h2>
        <div className="loading-spinner">
          <p>🔍 Discovering keywords from your websites...</p>
          <p>📊 Analyzing competition and search volumes...</p>
          <p>💰 Calculating optimal CPC bids...</p>
          <p>🎯 Creating campaign themes...</p>
        </div>
        <style>{`
          .loading-spinner {
            text-align: center;
            padding: 40px;
            font-size: 16px;
            line-height: 2;
          }
          .loading-spinner p {
            margin: 10px 0;
            opacity: 0.8;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>SEM Campaign Planner</h1>
      
      {error && (
        <div className="error-message" style={{
          background: '#fee', 
          border: '1px solid #fcc', 
          padding: '10px', 
          borderRadius: '5px', 
          marginBottom: '20px',
          color: '#c00'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ maxWidth: '600px' }}>
        <div className="form-section">
          <h3>Website Information</h3>
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Brand Website URL *
            </label>
            <input 
              type="url" 
              value={formData.brandWebsite}
              onChange={(e) => setFormData({...formData, brandWebsite: e.target.value})}
              required
              placeholder="https://yourwebsite.com"
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Competitor Website URL
            </label>
            <input 
              type="url" 
              value={formData.competitorWebsite}
              onChange={(e) => setFormData({...formData, competitorWebsite: e.target.value})}
              placeholder="https://competitor.com"
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Service Locations
            </label>
            <input 
              type="text" 
              value={formData.serviceLocations}
              onChange={(e) => setFormData({...formData, serviceLocations: e.target.value})}
              placeholder="New York, Los Angeles, Chicago"
              style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}
            />
            <small style={{ color: '#666', fontSize: '14px' }}>Separate multiple locations with commas</small>
          </div>
        </div>

        <div className="budget-section" style={{ marginTop: '30px' }}>
          <h3>Monthly Ad Budgets</h3>
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              Shopping Ads Budget: ${formData.shoppingBudget.toLocaleString()}
            </label>
            <input 
              type="range" 
              min="1000" 
              max="50000" 
              step="500"
              value={formData.shoppingBudget}
              onChange={(e) => setFormData({...formData, shoppingBudget: e.target.value})}
              style={{ width: '100%', marginBottom: '5px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666' }}>
              <span>$1,000</span>
              <span>$50,000</span>
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              Search Ads Budget: ${formData.searchBudget.toLocaleString()}
            </label>
            <input 
              type="range" 
              min="1000" 
              max="50000" 
              step="500"
              value={formData.searchBudget}
              onChange={(e) => setFormData({...formData, searchBudget: e.target.value})}
              style={{ width: '100%', marginBottom: '5px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666' }}>
              <span>$1,000</span>
              <span>$50,000</span>
            </div>
          </div>
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              Performance Max Budget: ${formData.pmaxBudget.toLocaleString()}
            </label>
            <input 
              type="range" 
              min="1000" 
              max="50000" 
              step="500"
              value={formData.pmaxBudget}
              onChange={(e) => setFormData({...formData, pmaxBudget: e.target.value})}
              style={{ width: '100%', marginBottom: '5px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666' }}>
              <span>$1,000</span>
              <span>$50,000</span>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            padding: '15px', 
            borderRadius: '5px', 
            marginTop: '20px',
            border: '1px solid #dee2e6'
          }}>
            <strong>Total Monthly Budget: ${(parseInt(formData.shoppingBudget) + parseInt(formData.searchBudget) + parseInt(formData.pmaxBudget)).toLocaleString()}</strong>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{
            background: '#007bff',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            fontSize: '16px',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '30px',
            width: '100%'
          }}
        >
          {loading ? 'Analyzing...' : 'Generate SEM Plan'}
        </button>
      </form>
    </div>
  );
}

export default PlannerWizard;