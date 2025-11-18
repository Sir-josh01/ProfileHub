
import React from "react";
import profilesData from "@/app/data/data.json"; 
import Link from "next/link"; 

export const metadata = {
  title: "Profiles | ProfileHub",
};

const ProfileCard = ({ profile }) => (
    <Link href={`/profiles/${profile.id}`} className="profile-card">
        <div className="profile-avatar">
            <span>{profile.name.charAt(0)}</span>
        </div>
        <div className="profile-info">
            <h3 className="profile-name">{profile.name}</h3>
            <p className="profile-role">{profile.role}</p> 
        </div>
    </Link>
);






