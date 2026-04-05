'use client';

import Image from 'next/image';

const ProfileSection = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-purple-400 shadow-lg">
        <Image
          src="/images/profile.jpg"
          alt="Stephen Ochieng Profile Picture"
          fill
          sizes="(max-width: 640px) 160px, 192px"
          className="object-cover"
          priority
        />
      </div>
      <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white text-center">
        Stephen Ochieng
      </h2>
    </div>
  );
};

export default ProfileSection;
