import React from "react";

interface CharAvatarProps {
  fullName: string;
  size?: string; // e.g., "w-20 h-20"
}

const getInitials = (name: string) => {
  if (!name) return "";
  const names = name.trim().split(" ");
  if (names.length === 1) return names[0][0].toUpperCase();
  return (names[0][0] + names[names.length - 1][0]).toUpperCase();
};

const CharAvatar: React.FC<CharAvatarProps> = ({
  fullName,
  size = "w-20 h-20",
}) => (
  <div
    className={`flex items-center justify-center ${size} rounded-full bg-gradient-to-bl from-blue-300 to-purple-500 text-white font-bold text-3xl shadow-lg`}
    title={fullName}
  >
    {getInitials(fullName)}
  </div>
);

export default CharAvatar;
