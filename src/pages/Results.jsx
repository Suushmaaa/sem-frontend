import React, { useState, useEffect } from 'react';

function Results() {
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('keywords');

  useEffect(() => {
    const storedResults = localStorage.getItem('semResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }
  }, []);

  if (!results) {
    return (
      <div className="container">
        <h2>No Results Found</h2>
        <p>Please run the SEM analysis first.</p>
        <button onClick={() => window.location.href = '/planner'}>
          Go to Planner
        </button>
      </div>
    );
  }

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '20px' },
    header: { borderBottom: '2px solid #e9ecef', paddingBottom: '20px', marginBottom: '30px' },
    tabNavigation: { 
      display: 'flex', 
      borderBottom: '1px solid #dee2e6', 
      marginBottom: '20px',
      gap: '0'
    },
    tab: {
      padding: '12px 24px',
      background: '#f8f9fa',
      border: '1px solid #dee2e6',
      borderBottom: 'none',
      cursor: 'pointer',
      borderTopLeftRadius: '5px',
      borderTopRightRadius: '5px',
      marginRight: '2px'
    },
    activeTab: {
      background: '#fff',
      borderColor: '#007bff',
      color: '#007bff',
      fontWeight: 'bold'
    },
    keywordTable: {
      width: '100%',
      borderCollapse: 'collapse',
      background: '#fff',
      borderRadius: '5px',
      overflow: 'hidden',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    th: {
      background: '#007bff',
      color: 'white',
      padding: '12px',
      textAlign: 'left',
      fontWeight: 'bold'
    },
    td: {
      padding: '10px 12px',
      borderBottom: '1px solid #dee2e6'
    },
    adGroupCard: {
      background: '#fff',
      border: '1px solid #dee2e6',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    badge: {
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: 'bold'
    }
  };

  const getCompetitionBadge = (competition) => {
    const colors = {
      'HIGH': { bg: '#dc3545', color: 'white' },
      'MEDIUM': { bg: '#ffc107', color: 'black' },
      'LOW': { bg: '#28a745', color: 'white' }
    };
    const style = colors[competition] || colors.MEDIUM;
    return (
      <span style={{ ...styles.badge, background: style.bg, color: style.color }}>
        {competition}
      </span>
    );
  };

  const renderKeywordsTab = () => (
    <div>
      <div style={{ marginBottom: '20px', background: '#e7f3ff', padding: '15px', borderRadius: '5px' }}>
        <h3>📊 Keyword Analysis Summary</h3>
        <p><strong>Total Keywords Found:</strong> {results.total_keywords}</p>
        <p><strong>Seed Keywords Used:</strong> {results.seed_keywords_used?.join(', ')}</p>
      </div>

      <table style={styles.keywordTable}>
        <thead>
          <tr>
            <th style={styles.th}>Keyword</th>
            <th style={styles.th}>Search Volume</th>
            <th style={styles.th}>Competition</th>
            <th style={styles.th}>CPC Range</th>
            <th style={styles.th}>Priority</th>
          </tr>
        </thead>
        <tbody>
          {results.keywords.slice(0, 50).map((keyword, index) => (
            <tr key={index} style={{ background: index % 2 === 0 ? '#f8f9fa' : '#fff' }}>
              <td style={styles.td}><strong>{keyword.keyword}</strong></td>
              <td style={styles.td}>{keyword.search_volume?.toLocaleString()}</td>
              <td style={styles.td}>{getCompetitionBadge(keyword.competition)}</td>
              <td style={styles.td}>${keyword.cpc_low} - ${keyword.cpc_high}</td>
              <td style={styles.td}>
                {results.cpc_recommendations[keyword.keyword]?.priority || 'MEDIUM'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAdGroupsTab = () => (
    <div>
      <h3 style={{ marginBottom: '20px' }}>🎯 Recommended Ad Groups for Search Campaign</h3>
      
      {Object.entries(results.ad_groups).map(([groupName, keywords]) => (
        <div key={groupName} style={styles.adGroupCard}>
          <h4 style={{ color: '#007bff', marginBottom: '15px', textTransform: 'capitalize' }}>
            {groupName.replace('_', ' ')} ({keywords.length} keywords)
          </h4>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px' }}>
            {keywords.slice(0, 10).map((keyword, index) => (
              <div key={index} style={{ 
                background: '#f8f9fa', 
                padding: '8px 12px', 
                borderRadius: '5px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{keyword.keyword}</span>
                <span style={{ fontSize: '12px', color: '#666' }}>
                  {keyword.search_volume?.toLocaleString()} searches
                </span>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '15px', padding: '10px', background: '#e7f3ff', borderRadius: '5px' }}>
            <p><strong>Recommended Match Types:</strong> Broad Match Modifier, Phrase Match</p>
            <p><strong>Suggested CPC Range:</strong> ${Math.min(...keywords.map(k => k.cpc_low)).toFixed(2)} - ${Math.max(...keywords.map(k => k.cpc_high)).toFixed(2)}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderCampaignThemesTab = () => (
    <div>
      <h3 style={{ marginBottom: '20px' }}>🚀 Performance Max Campaign Themes</h3>
      
      {Object.entries(results.campaign_suggestions.performance_max_themes).map(([themeType, themes]) => (
        <div key={themeType} style={styles.adGroupCard}>
          <h4 style={{ color: '#28a745', marginBottom: '15px', textTransform: 'capitalize' }}>
            {themeType.replace('_', ' ')}
          </h4>
          
          {themes.map((theme, index) => (
            <div key={index} style={{ 
              background: '#f0fff4', 
              border: '1px solid #d4edda',
              padding: '15px', 
              borderRadius: '5px',
              marginBottom: '10px'
            }}>
              <h5>{theme.theme}</h5>
              <p><strong>Keywords:</strong> {theme.keywords}</p>
              <p><strong>Estimated Monthly Reach:</strong> {theme.estimated_reach?.toLocaleString()} searches</p>
            </div>
          ))}
        </div>
      ))}

      <div style={styles.adGroupCard}>
        <h4 style={{ color: '#6f42c1' }}>💰 Budget Allocation</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
          <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '5px', textAlign: 'center' }}>
            <h5>Shopping Ads</h5>
            <p style={{ fontSize: '24px', color: '#007bff', fontWeight: 'bold' }}>
              ${results.campaign_suggestions.budget_allocation.shopping_budget.toLocaleString()}
            </p>
          </div>
          <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '5px', textAlign: 'center' }}>
            <h5>Search Ads</h5>
            <p style={{ fontSize: '24px', color: '#28a745', fontWeight: 'bold' }}>
              ${results.campaign_suggestions.budget_allocation.search_budget.toLocaleString()}
            </p>
          </div>
          <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '5px', textAlign: 'center' }}>
            <h5>Performance Max</h5>
            <p style={{ fontSize: '24px', color: '#dc3545', fontWeight: 'bold' }}>
              ${results.campaign_suggestions.budget_allocation.pmax_budget.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCPCRecommendationsTab = () => (
    <div>
      <h3 style={{ marginBottom: '20px' }}>💲 CPC Bid Recommendations (2% Conversion Rate)</h3>
      
      <table style={styles.keywordTable}>
        <thead>
          <tr>
            <th style={styles.th}>Keyword</th>
            <th style={styles.th}>Suggested CPC</th>
            <th style={styles.th}>Target CPA</th>
            <th style={styles.th}>Priority</th>
            <th style={styles.th}>Competition</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(results.cpc_recommendations).slice(0, 30).map(([keyword, rec], index) => (
            <tr key={index} style={{ background: index % 2 === 0 ? '#f8f9fa' : '#fff' }}>
              <td style={styles.td}><strong>{keyword}</strong></td>
              <td style={styles.td}>${rec.suggested_cpc}</td>
              <td style={styles.td}>${rec.target_cpa}</td>
              <td style={styles.td}>
                <span style={{
                  ...styles.badge,
                  background: rec.priority === 'HIGH' ? '#28a745' : '#ffc107',
                  color: rec.priority === 'HIGH' ? 'white' : 'black'
                }}>
                  {rec.priority}
                </span>
              </td>
              <td style={styles.td}>{getCompetitionBadge(rec.competition)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>🎯 SEM Campaign Analysis Results</h1>
        <p>Complete keyword research and campaign recommendations based on your inputs</p>
        <button 
          onClick={() => window.location.href = '/planner'}
          style={{ 
            background: '#6c757d', 
            color: 'white', 
            border: 'none', 
            padding: '8px 16px', 
            borderRadius: '5px',
            marginTop: '10px'
          }}
        >
          Run New Analysis
        </button>
      </div>

      <div style={styles.tabNavigation}>
        {[
          { key: 'keywords', label: '🔍 Keywords' },
          { key: 'adgroups', label: '🎯 Ad Groups' },
          { key: 'themes', label: '🚀 Campaign Themes' },
          { key: 'cpc', label: '💲 CPC Recommendations' }
        ].map(tab => (
          <div
            key={tab.key}
            style={{
              ...styles.tab,
              ...(activeTab === tab.key ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div>
        {activeTab === 'keywords' && renderKeywordsTab()}
        {activeTab === 'adgroups' && renderAdGroupsTab()}
        {activeTab === 'themes' && renderCampaignThemesTab()}
        {activeTab === 'cpc' && renderCPCRecommendationsTab()}
      </div>
    </div>
  );
}

export default Results;