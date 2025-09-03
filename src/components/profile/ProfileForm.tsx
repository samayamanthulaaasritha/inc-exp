import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Camera, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { uploadToCloudinary } from '../../config/cloudinary';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

interface ProfileFormData {
  displayName: string;
  email: string;
}

export const ProfileForm: React.FC = () => {
  const { currentUser, updateUserProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    defaultValues: {
      displayName: currentUser?.displayName || '',
      email: currentUser?.email || '',
    },
  });

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const photoURL = await uploadToCloudinary(file);
      await updateUserProfile({ photoURL });
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setUploadingImage(false);
    }
  };

  const onSubmit = async (data: ProfileFormData) => {
    try {
      setLoading(true);
      await updateUserProfile({ displayName: data.displayName });
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card gradient>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-8">
            Profile Settings
          </h2>

          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
              >
                {currentUser?.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={32} />
                )}
              </motion.div>
              
              <label className="absolute bottom-0 right-0 p-2 bg-white dark:bg-slate-800 rounded-full shadow-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <Camera size={16} className="text-slate-600 dark:text-slate-400" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
            
            {uploadingImage && (
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Uploading image...
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              type="text"
              label="Display Name"
              placeholder="Enter your display name"
              leftIcon={<User size={20} />}
              error={errors.displayName?.message}
              {...register('displayName')}
            />

            <Input
              type="email"
              label="Email Address"
              value={currentUser?.email || ''}
              disabled
              leftIcon={<User size={20} />}
              className="opacity-60 cursor-not-allowed"
            />

            <Button
              type="submit"
              loading={loading}
              className="w-full"
            >
              Update Profile
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};