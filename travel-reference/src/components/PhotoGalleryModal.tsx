import React, { useState } from 'react';
import { X, Camera, Image, Upload, Heart, Share2, Plus } from 'lucide-react';

interface PhotoGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PhotoItem {
  id: string;
  url: string;
  caption: string;
  likes: number;
}

export const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({ isOpen, onClose }) => {
  const [photos, setPhotos] = useState<PhotoItem[]>([
    {
      id: 'p1',
      url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=600&auto=format&fit=crop',
      caption: 'Santorini Sunset Breeze',
      likes: 24
    },
    {
      id: 'p2',
      url: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop',
      caption: 'Maldives Overwater Lagoon',
      likes: 38
    },
    {
      id: 'p3',
      url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop',
      caption: 'Kyoto Cherry Blossom Shrine',
      likes: 19
    },
    {
      id: 'p4',
      url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=600&auto=format&fit=crop',
      caption: 'Canadian Banff Reflection',
      likes: 42
    }
  ]);

  if (!isOpen) return null;

  const handleLike = (id: string) => {
    setPhotos(photos.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-sky-100 p-6 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Travel Memories & Photos</h3>
              <p className="text-xs text-gray-500">Capture and share your journey moments</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Action */}
        <div className="my-4 flex justify-between items-center bg-sky-50 p-3 rounded-2xl border border-sky-100">
          <span className="text-xs font-medium text-sky-900">Have new trip memories to share?</span>
          <button
            onClick={() => alert('Photo upload simulated! Memory added to album.')}
            className="px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-sky-700 flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Photo</span>
          </button>
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-2 gap-3 overflow-y-auto pr-1 flex-1">
          {photos.map((item) => (
            <div key={item.id} className="group relative rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
              <img
                src={item.url}
                alt={item.caption}
                referrerPolicy="no-referrer"
                className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-2 bg-white flex items-center justify-between">
                <span className="text-[11px] font-semibold text-gray-800 truncate">{item.caption}</span>
                <button
                  onClick={() => handleLike(item.id)}
                  className="flex items-center gap-1 text-[11px] font-bold text-rose-500 hover:scale-110 transition-transform"
                >
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>{item.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
