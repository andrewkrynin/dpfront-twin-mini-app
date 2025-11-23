'use client';

import { Button } from '@dpfront/ui/components/button';
import { Input } from '@dpfront/ui/components/input';
import { Label } from '@dpfront/ui/components/label';
import { Textarea } from '@dpfront/ui/components/textarea';
import { useState } from 'react';

interface Category {
  id: string;
  emoji: string;
  label: string;
  selected: boolean;
}

const initialCategories: Category[] = [
  { id: 'web3', emoji: '📊', label: 'Web3 Guru', selected: true },
  { id: 'marketing', emoji: '🤑', label: 'Marketing', selected: false },
  { id: 'ai', emoji: '🧠', label: 'AI Guru', selected: false },
  { id: 'tech', emoji: '🧑‍💻', label: 'Tech', selected: false },
  { id: 'business', emoji: '💸', label: 'Business', selected: false },
  { id: 'health', emoji: '💊', label: 'Health', selected: false },
  { id: 'lifestyle', emoji: '📚', label: 'Lifestyle', selected: false },
  { id: 'art', emoji: '🖼️', label: 'Art', selected: false },
  { id: 'music', emoji: '🎧', label: 'Music', selected: false },
  { id: 'sports', emoji: '🏋️‍♀️', label: 'Sports', selected: false },
  { id: 'science', emoji: '🧬', label: 'Science', selected: false },
];

const sidebarItems = [
  { id: 'profile', icon: '👤', label: 'Profile', active: true },
  { id: 'social', icon: '🔗', label: 'Social Links', active: false },
  { id: 'purpose', icon: '📄', label: 'Purpose & Instructions', active: false },
  { id: 'style', icon: '🗣️', label: 'Speaking Style', active: false },
  { id: 'response', icon: '💬', label: 'Response Setting', active: false },
  { id: 'questions', icon: '❓', label: 'Suggested Questions', active: false },
  { id: 'experience', icon: '⚙️', label: 'Experience Settings', active: false },
];

export function AgentProfileForm() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [name, setName] = useState('Vitalik Buterin');
  const [description, setDescription] = useState('Computer programmer and co-founder of Ethereum');
  const [handle, setHandle] = useState('Vitalik Buterin');
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setCategories(prev =>
      prev.map(cat => (cat.id === id ? { ...cat, selected: !cat.selected } : cat))
    );
  };

  const characterCount = description.length;
  const maxCharacters = 1500;

  return (
    <div className="min-h-screen bg-[#FCFCF7] font-space-grotesk">
      {/* Top Navigation */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#FCFCF7]">
        <div className="flex items-center gap-4">
          <span className="text-[#161424] text-xl">←</span>
          <span className="text-xl text-black font-space-grotesk">Doppelgangers App</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Navigation Pills */}
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm text-[#161424] rounded-full">
              Dashboard
            </button>
            <button className="px-4 py-2 text-sm text-[#161424] bg-[#F3F4FF] rounded-full">
              Agent
            </button>
            <button className="px-4 py-2 text-sm text-[#161424] rounded-full">
              Access
            </button>
            <button className="px-4 py-2 text-sm text-[#161424] rounded-full">
              Monetization
            </button>
          </div>

          {/* Publish Button */}
          <Button className="bg-[#161424] text-white px-6 py-3 rounded-full font-space-grotesk hover:bg-[#161424]/90">
            🧠 Publish
          </Button>

          {/* Profile Avatar */}
          <div className="w-12 h-12 bg-[#C2C4F9] rounded-full flex items-center justify-center">
            <div className="w-8 h-8 bg-[#B4D1C4] rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-80 h-screen bg-white border-r border-[#E6E6FF] shadow-sm">
          <div className="p-10">
            {/* Agent Header */}
            <div className="flex items-center justify-between mb-12">
              <h1 className="text-2xl text-black font-space-grotesk">Agent</h1>
              <span className="text-[#687699] text-xl">⋮⋮</span>
            </div>

            {/* Selected Agent */}
            <div className="flex items-center gap-3 p-3 bg-[#C2C4F9] rounded-full mb-12">
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              <span className="flex-1 text-black font-space-grotesk">{name}</span>
              <span className="text-[#687699] text-lg">▼</span>
            </div>

            {/* Navigation Sections */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm text-[#687699] font-space-grotesk mb-4">Identity</h3>
                <div className="space-y-2">
                  {sidebarItems.slice(0, 2).map(item => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 p-3 rounded-full ${
                        item.active ? 'bg-[#F3F4FF]' : ''
                      }`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-black font-space-grotesk">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm text-[#687699] font-space-grotesk mb-4">Behaviour</h3>
                <div className="space-y-2">
                  {sidebarItems.slice(2, 5).map(item => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 p-3 rounded-full ${
                        item.active ? 'bg-[#F3F4FF]' : ''
                      }`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-black font-space-grotesk">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm text-[#687699] font-space-grotesk mb-4">Appearance</h3>
                <div className="space-y-2">
                  {sidebarItems.slice(5).map(item => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-3 p-3 rounded-full ${
                        item.active ? 'bg-[#F3F4FF]' : ''
                      }`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-black font-space-grotesk">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex justify-center py-16">
          <div className="w-full max-w-2xl px-8">
            <div className="space-y-10">
              {/* Profile Section */}
              <div className="space-y-6">
                <h2 className="text-2xl text-black font-space-grotesk">Profile</h2>

                {/* Profile Image */}
                <div className="flex items-center gap-2">
                  <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
                  <button className="px-4 py-2 bg-[#F3F4FF] rounded-full text-xs text-black font-space-grotesk">
                    Upload Image
                  </button>
                </div>

                {/* Name Field */}
                <div className="space-y-1">
                  <Label className="text-black font-space-grotesk">Name</Label>
                  <Input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="border-[#C2C4F9] text-[#687699] placeholder:text-[#687699] font-space-grotesk"
                    placeholder="Vitalik Buterin"
                  />
                </div>
              </div>

              {/* Description Section */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <Label className="text-black font-space-grotesk">Description</Label>
                  <p className="text-xs text-[#687699] font-space-grotesk leading-normal">
                    A longer overview of this clone's identity, background, and experiences. This will
                    be displayed on your clone's profile page.
                  </p>
                  <Textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    className="min-h-16 border-[#C2C4F9] text-[#687699] placeholder:text-[#687699] font-space-grotesk resize-none"
                    placeholder="Computer programmer and co-founder of Ethereum"
                  />
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#687699] font-space-grotesk">
                    {characterCount}/{maxCharacters}
                  </span>
                </div>
              </div>

              {/* Category Section */}
              <div className="space-y-4">
                <Label className="text-black font-space-grotesk">Category</Label>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-4">
                    {categories.slice(0, 5).map(category => (
                      <button
                        key={category.id}
                        onClick={() => toggleCategory(category.id)}
                        className={`flex items-center gap-1 px-3 py-2 rounded-full text-sm font-space-grotesk transition-colors ${
                          category.selected
                            ? 'bg-[#C2C4F9] text-black'
                            : 'bg-[#FCFCF7] text-black hover:bg-[#F3F4FF]'
                        }`}
                      >
                        <span>{category.emoji}</span>
                        <span>{category.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {categories.slice(5).map(category => (
                      <button
                        key={category.id}
                        onClick={() => toggleCategory(category.id)}
                        className={`flex items-center gap-1 px-3 py-2 rounded-full text-sm font-space-grotesk transition-colors ${
                          category.selected
                            ? 'bg-[#C2C4F9] text-black'
                            : 'bg-[#FCFCF7] text-black hover:bg-[#F3F4FF]'
                        }`}
                      >
                        <span>{category.emoji}</span>
                        <span>{category.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Agent Handle Section */}
              <div className="space-y-1">
                <Label className="text-black font-space-grotesk">Agent Handle</Label>
                <div className="flex">
                  <div className="flex items-center px-8 py-2 bg-[#F3F4FF] border border-[#C2C4F9] border-r-0 rounded-l-lg">
                    <span className="text-xs text-[#687699] font-space-grotesk">www.dopp.ai/</span>
                  </div>
                  <Input
                    value={handle}
                    onChange={e => setHandle(e.target.value)}
                    className="flex-1 border-[#C2C4F9] border-l-0 rounded-l-none text-[#687699] placeholder:text-[#687699] font-space-grotesk"
                    placeholder="Vitalik Buterin"
                  />
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-center pt-8">
                <Button className="w-80 bg-[#1F1F4A] text-white py-4 rounded-full text-base font-space-grotesk hover:bg-[#1F1F4A]/90">
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
