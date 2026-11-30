import React, { useState } from 'react';
import './App.css';
import { Navbar } from './components/Header/Navbar';
import { HeroCard } from './components/Hero/HeroCard';
import { HeroContent } from './components/Hero/HeroContent';
import { FeatureCards } from './components/Features/FeatureCards';
import { SectionPlaceholder } from './components/Sections/SectionPlaceholder';
import { SelectionModal } from './components/Modal/SelectionModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);

  return (
    <div className="page-wrapper">
      <div className="main-container">
        <Navbar 
          activeTab={activeTab} 
          onSelectTab={setActiveTab}
          onOpenSelectModal={() => setIsSelectModalOpen(true)}
        />

        <main className="content-area">
          {activeTab === 'overview' ? (
            <div className="overview-view">
              <section className="hero-section">
                <div className="hero-tag-wrapper">
                  <span className="hero-tag">СОЗДАНО С ВНИМАНИЕМ</span>
                </div>

                <div className="hero-grid">
                  <HeroCard />
                  <HeroContent 
                    onExploreClick={() => setActiveTab('directions')} 
                  />
                </div>
              </section>

              <FeatureCards />
            </div>
          ) : (
            <SectionPlaceholder 
              sectionId={activeTab} 
              onBackToOverview={() => setActiveTab('overview')} 
            />
          )}
        </main>
      </div>

      <SelectionModal 
        isOpen={isSelectModalOpen} 
        onClose={() => setIsSelectModalOpen(false)} 
      />

    </div>
  );
}
