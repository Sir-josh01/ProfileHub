// app/components/ProfileCard.js
import Link from 'next/link';
import Image from 'next/image';


export default function ProfileCard({ profile }) {
  return (
    <Link href={`/profiles/${profile.id}`} passHref>
      <div className="profile-card">
        <div className="profile-image-container">
          {/* <Image 
            src={profile.image || "/default-profile.jpg"} 
            alt={`Profile image of ${profile.name}`} 
            className="profile-image"
            width={100}
            height={100}
          /> */}
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <h3 className="profile-name">{profile.name}</h3>
          <p className="profile-role">{profile.role}</p>
        </div>

      </div>
    </Link>
  );
}