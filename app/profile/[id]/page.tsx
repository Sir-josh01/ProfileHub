import React from "react";
import users from "@/app/data/data.json";
import { notFound } from "next/navigation";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
}

type paramProps = {
  params: {
    id: string;
  };
};

export default async function page(props: paramProps) {
  const awaitedParams = await props.params;
  const userId = parseInt(awaitedParams.id);

  const allUsers: User[] = users as User[];
  const user = allUsers.find((n) => n.id === userId);

  if (!user) {
    notFound();
  }
  
  return (
    <div>
      <h2 className="font-bold text-[20px] mb-4">Skills/Equipment and Details</h2>
      <div>
        <ul className="mb-4">
          <li>
            {" "}
            Stealth: Mastery of Vanilla JavaScript and Native Web APIs (no bulky
            frameworks needed).{" "}
          </li>
          <li>
            {" "}
            Weapon: Sharpened focus on Frontend Performance and UI/UX precision.
          </li>
          <li>
            {" "}
            Technique: Specialized in data correlation and analysis (e.g.,
            impact assessment of digital tools on financial performance).
          </li>
        </ul>
      </div>
      <h1 className="text-[24px] font-bold mb-4">{user.name}</h1>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <h3 className="text-[18px] font-semibold mt-4">Address</h3>
      <p>
        {user.address.street}, {user.address.suite}
      </p>
      <p>
        {user.address.city}, {user.address.zipcode}
      </p>
    </div>
  );
}











// app/profiles/[id]/page.js

// import React from "react";
// // 1. Updated data path and variable name
// import profilesData from "@/data/profiles.json"; 
// import { notFound } from "next/navigation";
// import Link from 'next/link'; // Import Link for Back button

// // 2. Updated Interface Name and included the new 'role' field
// interface Profile {
//   id: number;
//   name: string;
//   role: string;
//   username: string;
//   email: string;
//   phone: string;
//   website: string;
//   company: {
//     name: string;
//     catchPhrase: string;
//     bs: string;
//   };
//   address: {
//     street: string;
//     suite: string;
//     city: string;
//     zipcode: string;
//     geo: {
//       lat: string;
//       lng: string;
//     };
//   };
// }

// type paramProps = {
//   params: {
//     id: string;
//   };
// };

// // 3. Updated dynamic metadata title
// export async function generateMetadata({ params }: paramProps) {
//     const profileId = parseInt(params.id);
//     const allProfiles: Profile[] = profilesData as Profile[];
//     const profile = allProfiles.find((p) => p.id === profileId);

//     return {
//         title: profile ? `${profile.name} | ProfileHub` : "Profile Not Found",
//     };
// }


// export default async function ProfileDetailPage({ params }: paramProps) {
//   // Renamed variables for clarity
//   const profileId = parseInt(params.id);
//   const allProfiles: Profile[] = profilesData as Profile[];
//   const profile = allProfiles.find((p) => p.id === profileId);

//   if (!profile) {
//     notFound();
//   }
  
//   return (
//     <div className="container profile-detail-wrapper">
      
//       {/* Back Button */}
//       <Link href="/profiles" className="back-link">
//         &larr; Back to Profiles List
//       </Link>

//       <div className="detail-card">
//           <div className="detail-header">
//               <div className="profile-avatar detail-avatar">
//                   {/* Display first initial */}
//                   <span>{profile.name.charAt(0)}</span>
//               </div>
//               <div className="header-info">
//                   <h1 className="detail-name">{profile.name}</h1>
//                   <p className="detail-role">{profile.role}</p>
//               </div>
//           </div>

//           <hr className="detail-separator" />

//           {/* Contact Details Section */}
//           <div className="section">
//               <h2 className="section-title">📞 Contact & Online</h2>
//               <p><strong>Username:</strong> {profile.username}</p>
//               <p><strong>Email:</strong> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
//               <p><strong>Phone:</strong> {profile.phone}</p>
//               <p><strong>Website:</strong> <a href={`http://${profile.website}`} target="_blank" rel="noopener noreferrer">{profile.website}</a></p>
//           </div>

//           {/* Company Details Section */}
//           <div className="section">
//               <h2 className="section-title">🏢 Company Details</h2>
//               <p><strong>Company:</strong> {profile.company.name}</p>
//               <p><strong>Catchphrase:</strong> <em>"{profile.company.catchPhrase}"</em></p>
//               <p><strong>Business Focus:</strong> {profile.company.bs}</p>
//           </div>

//           {/* Address Section */}
//           <div className="section">
//               <h2 className="section-title">📍 Address</h2>
//               <p>
//                   {profile.address.street}, {profile.address.suite}
//               </p>
//               <p>
//                   {profile.address.city}, {profile.address.zipcode}
//               </p>
//           </div>
//       </div>
//     </div>
//   );
// }




// Inside app/profiles/[id]/page.js

// ... (other imports and code)

// export async function generateStaticParams() {
//   // Fetch the entire list of profiles
//   return profilesData.map((profile) => ({
//     id: profile.id.toString(), // Must return strings
//   }));
// }
// ... (rest of your component)