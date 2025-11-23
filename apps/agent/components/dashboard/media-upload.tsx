'use client';

import { Button, Card, Tabs, TabsContent, TabsList, TabsTrigger, Textarea } from '@dpfront/ui';
import { FileText, ImageIcon, Loader2, Sparkles, Upload, Video, X } from 'lucide-react';
import { toast } from 'sonner';

import type React from 'react';
import { useRef, useState } from 'react';

interface MediaFile {
  id: string;
  type: 'image' | 'video' | 'gif';
  url: string;
  file?: File;
  preview?: string;
  isGenerated?: boolean;
}

interface MediaUploadProps {
  onUpload: (files: MediaFile[]) => void;
  onClose: () => void;
  maxFiles: number;
}

export const MediaUpload = ({ onUpload, onClose, maxFiles }: MediaUploadProps) => {
  const [selectedFiles, setSelectedFiles] = useState<MediaFile[]>([]);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + selectedFiles.length > maxFiles) {
      toast.error(`You can only upload up to ${maxFiles} files`);
      return;
    }

    const newMediaFiles: MediaFile[] = files.map(file => {
      const type = file.type.startsWith('image/')
        ? file.type === 'image/gif'
          ? 'gif'
          : 'image'
        : 'video';

      return {
        id: Math.random().toString(36).substr(2, 9),
        type,
        url: URL.createObjectURL(file),
        file,
        preview: URL.createObjectURL(file),
        isGenerated: false,
      };
    });

    setSelectedFiles(prev => [...prev, ...newMediaFiles]);
  };

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a description for the image');
      return;
    }

    if (selectedFiles.length >= maxFiles) {
      toast.error(`You can only have up to ${maxFiles} files`);
      return;
    }

    setIsGenerating(true);

    try {
      // Using Fal AI for image generation
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          model: 'fal-ai/flux/schnell', // Fast model for quick generation
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();

      // Convert the generated image URL to a blob and create a File object
      const imageResponse = await fetch(data.images[0].url);
      const imageBlob = await imageResponse.blob();
      const imageFile = new File([imageBlob], `generated-${Date.now()}.png`, { type: 'image/png' });

      const generatedMedia: MediaFile = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'image',
        url: data.images[0].url,
        file: imageFile,
        preview: data.images[0].url,
        isGenerated: true,
      };

      setSelectedFiles(prev => [...prev, generatedMedia]);
      setPrompt('');
      toast.success('Image generated successfully!');

      // Switch to upload tab to show the generated image
      setActiveTab('upload');
    } catch (error) {
      console.error('Error generating image:', error);
      toast.error('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRemoveFile = (fileId: string) => {
    setSelectedFiles(prev => {
      const fileToRemove = prev.find(f => f.id === fileId);
      if (fileToRemove?.preview && !fileToRemove.isGenerated) {
        URL.revokeObjectURL(fileToRemove.preview);
      }
      return prev.filter(f => f.id !== fileId);
    });
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) {
      toast.error('Please select at least one file or generate an image');
      return;
    }
    onUpload(selectedFiles);
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-6 h-6" />;
      case 'video':
        return <Video className="w-6 h-6" />;
      case 'gif':
        return <FileText className="w-6 h-6" />;
      default:
        return <FileText className="w-6 h-6" />;
    }
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Add Media</h3>
        <Button size="sm" variant="ghost" className="p-1 h-6 w-6" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload" className="text-xs">
            <Upload className="w-3 h-3 mr-1" />
            Upload Files
          </TabsTrigger>
          <TabsTrigger value="generate" className="text-xs">
            <Sparkles className="w-3 h-3 mr-1" />
            AI Generate
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-3 mt-4">
          {/* File Input */}
          <div
            className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Click to upload images, videos, or GIFs</p>
            <p className="text-xs text-muted-foreground mt-1">
              Max {maxFiles} files, up to 10MB each
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*,.gif"
            onChange={handleFileSelect}
            className="hidden"
          />
        </TabsContent>

        <TabsContent value="generate" className="space-y-3 mt-4">
          {/* AI Image Generation */}
          <div className="space-y-3">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">
                Describe the image you want to generate
              </label>
              <Textarea
                placeholder="A beautiful sunset over mountains, digital art style..."
                value={prompt}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt(e.target.value)}
                className="min-h-[80px] text-sm"
                disabled={isGenerating}
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleGenerateImage}
                disabled={isGenerating || !prompt.trim() || selectedFiles.length >= maxFiles}
                className="flex-1"
                size="sm"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3 h-3 mr-2" />
                    Generate Image
                  </>
                )}
              </Button>
            </div>

            {selectedFiles.length >= maxFiles && (
              <p className="text-xs text-amber-600">
                Maximum number of files reached. Remove some files to generate more.
              </p>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Selected Files Preview */}
      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground flex items-center justify-between">
            <span>Selected Files ({selectedFiles.length})</span>
            {selectedFiles.some(f => f.isGenerated) && (
              <span className="flex items-center gap-1 text-blue-600">
                <Sparkles className="w-3 h-3" />
                AI Generated
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {selectedFiles.map(file => (
              <div key={file.id} className="relative group">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border overflow-hidden">
                  {file.type === 'image' || file.type === 'gif' ? (
                    <div className="relative w-full h-full">
                      <img
                        src={file.preview || '/placeholder.svg'}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      {file.isGenerated && (
                        <div className="absolute top-1 left-1 bg-blue-500 text-white rounded px-1 py-0.5">
                          <Sparkles className="w-2 h-2" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1">
                      {getFileIcon(file.type)}
                      <span className="text-xs text-muted-foreground truncate max-w-full px-1">
                        {file.file?.name || 'Generated file'}
                      </span>
                    </div>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleRemoveFile(file.id);
                  }}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Button */}
      <div className="flex gap-2 pt-2">
        <Button size="sm" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={handleUpload}
          disabled={selectedFiles.length === 0}
          className="flex-1"
        >
          Add Media ({selectedFiles.length})
        </Button>
      </div>
    </Card>
  );
};
