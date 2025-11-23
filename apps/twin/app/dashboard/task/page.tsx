'use client';

import { Instagram, Linkedin, NfcIcon, Stars, Twitter } from 'lucide-react';

import React from 'react';

interface TaskCardProps {
  platform: string;
  platformIcon: React.ReactNode;
  title: string;
  subtitle: string;
  points: number;
  isConnected?: boolean;
}

interface UpgradeCardProps {
  points: number;
}

const TaskCard: React.FC<TaskCardProps> = ({
  platform,
  platformIcon,
  title,
  subtitle,
  points,
  isConnected = false,
}) => {
  return (
    <div className="bg-white flex items-center justify-between px-2.5 py-1.5 rounded-2xl border border-[#f3f4ff] shadow-sm hover:shadow-md hover:bg-[#f3f4ff]/80 transition-all duration-200 cursor-pointer">
      <div className="flex items-center gap-2.5">
        <div className="w-12 h-12 rounded-full border border-[#c2c4f9] flex items-center justify-center">
          {platformIcon}
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-sm text-black font-normal">{title}</span>
          <span className="text-xs text-[#687699] text-center">{subtitle}</span>
        </div>
      </div>
      <div
        className={`flex items-center gap-2.5 px-4 py-1.5 rounded-full ${
          isConnected ? 'bg-[#161424] text-[#c2c4f9]' : 'bg-[#f3f4ff] text-[#1f1f4a]'
        }`}
      >
        <div className="w-6 h-6 relative">
          <Stars className="w-5 h-5" />
        </div>
        <span className="text-sm font-normal">{points}</span>
      </div>
    </div>
  );
};

// Main Component
export default function CreateTwinPage() {
  return (
    <div>
      <div className="space-y-4 max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-normal text-black mb-8">Tasks</h2>

        <TaskCard
          platform="Instagram"
          platformIcon={<Instagram className="w-5 h-5" />}
          title="Instagram"
          subtitle="Add Account"
          points={50}
        />

        <TaskCard
          platform="Twitter"
          platformIcon={<Twitter className="w-5 h-5" />}
          title="Twitter"
          subtitle="Add Account"
          points={50}
        />

        <TaskCard
          platform="LinkedIn"
          platformIcon={<Linkedin className="w-5 h-5" />}
          title="LinkedIn"
          subtitle="Share with friends"
          points={50}
        />

        <TaskCard
          platform="TikTok"
          platformIcon={<NfcIcon className="w-5 h-5" />}
          title="TikTok"
          subtitle="Record a video and share with friends"
          points={500}
        />
      </div>
    </div>
  );
}
