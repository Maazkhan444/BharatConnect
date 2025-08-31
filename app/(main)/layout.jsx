"use client";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import BottomNav from "@/components/shared/BottomNav";
import UploadModal from "@/components/shared/UploadModal";
import { useState } from "react";
import { PlusCircle } from "lucide-react";

export default function MainAppLayout({ children }) {
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="relative w-full h-screen max-w-md mx-auto bg-white dark:bg-black md:max-w-full">
        <main className="pb-16 md:pb-0 h-full">{children}</main>
        
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 md:hidden">
           <button 
             onClick={() => setUploadModalOpen(true)}
             className="bg-blue-600 text-white rounded-full p-3 shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-110"
           >
             <PlusCircle size={32} />
           </button>
        </div>

        <BottomNav onUploadClick={() => setUploadModalOpen(true)} />
        <UploadModal isOpen={isUploadModalOpen} onClose={() => setUploadModalOpen(false)} />
      </div>
    </ProtectedRoute>
  );
}