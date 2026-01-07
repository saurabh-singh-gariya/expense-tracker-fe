import React, { useEffect, useRef, useState } from "react";
import { FaUser } from "react-icons/fa";
import { LuTrash, LuUpload } from "react-icons/lu";

interface ProfilePictureUploadProps {
  image: File | null;
  setImage: (image: File | null) => void;
}

const ProfilePictureUpload: React.FC<ProfilePictureUploadProps> = ({
  image,
  setImage,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (image) {
      const url = URL.createObjectURL(image);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [image]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
    }
  };

  const handleImageDelete = () => {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-1 border-primary overflow-hidden bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center transition-colors">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Profile preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <FaUser className="text-primary text-2xl" />
          )}
        </div>

        {image ? (
          <button
            type="button"
            onClick={handleImageDelete}
            className="h-8 w-8 absolute bottom-0 right-0 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors duration-200 cursor-pointer"
          >
            <LuTrash />
          </button>
        ) : (
          <button
            type="button"
            onClick={triggerFileInput}
            className="h-8 w-8 absolute bottom-0 right-0 bg-violet-500 hover:bg-violet-600 text-white rounded-full p-2 shadow-lg transition-colors duration-200 cursor-pointer"
          >
            <LuUpload />
          </button>
        )}

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default ProfilePictureUpload;
