import React from 'react';
import './SplashScreen.css';

const SplashScreen = () => {
  return (
    <div className="splash-screen">
      <div className="splash-content">
        <img 
          src="/logo-fn-splash.svg" 
          alt="Grupo FN" 
          className="splash-logo" 
        />
        <div className="splash-loader">
          <div className="splash-spinner"></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;

