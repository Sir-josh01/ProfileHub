'use client'; 

import React, { useState, useEffect } from "react";
// import Link from "next/link"; 
import profilesData from "@/app/data/data.json"; 
import ProfileCard from "@/components/profileCard";

interface Profile {
  id: number;
  name: string;
  username: string;
}

const initialProfiles : Profile[] = profilesData as Profile[]; 

export default function ProfilesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>(initialProfiles);
  
  useEffect(() => {
    const termLower = searchTerm.toLowerCase();
    
    // Filter by name or role
    const results = initialProfiles.filter((profile: Profile) =>
      profile.name.toLowerCase().includes(termLower) ||
      profile.username.toLowerCase().includes(termLower)
    );

    setFilteredProfiles(results);
  }, [searchTerm]);

  return (
    <div className="container">
      <header className="main-header">
        <h1>ProfileHub</h1>
        
        {/* Search Input for filtering */}
        <input
          type="text"
          placeholder="Search profiles by name or role..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      </header>

      {/* Display Message if No Results Found */}
      {filteredProfiles.length === 0 ? (
        <p className="no-results-message">
          No profiles match **`{searchTerm}`**. Try a different search term.
        </p>
      ) : (
        <section className="profile-grid"> 
          {filteredProfiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </section>
      )}
    </div>
  );
}













/* 4. ABOUT PAGE STYLES */
/* =========================

.about-page {
  max-width: 800px; /* Smaller width for long-form text readability *
  margin: 40px auto;
  padding: 20px;
}

.content-section {
  padding: 30px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-top: 25px;
  margin-bottom: 10px;
  border-bottom: 2px solid #f4f7f9;
  padding-bottom: 5px;
}

.section-body {
  font-size: 1rem;
  line-height: 1.6;
  color: #444;
} */