// app/components/ProfileCard.js
import Link from 'next/link';
// import Image from 'next/image';

interface profile {
  id: number,
  name: string,
  username: string
};

type ProfileBag = {
  profile: profile
}

export default function ProfileCard({ profile }: ProfileBag) {
  // console.log(profile)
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
          <p className="profile-role">{profile.username}</p>
        </div>

      </div>
    </Link>

     
  );
}