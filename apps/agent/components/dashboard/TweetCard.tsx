'use client';

import { Avatar, AvatarFallback, AvatarImage, Badge, Button, Card } from '@dpfront/ui';
import {
  Calendar,
  CalendarDays,
  Clock,
  FileText,
  ImageIcon,
  Loader2,
  Save,
  Send,
  Video,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

import type React from 'react';
import { useRef, useState } from 'react';

import { useUserStore } from '@/hooks';

import { MediaUpload } from './media-upload';
import { ScheduleSelector } from './schedule-selector';

interface MediaFile {
  id: string;
  type: 'image' | 'video' | 'gif';
  url: string;
  file?: File;
  preview?: string;
}

interface TweetCardProps {
  tweet: {
    id: string;
    content: string;
    engagement: {
      likes: number;
      retweets: number;
      replies: number;
    };
    timestamp: string;
    trend: string;
    confidence: number;
  };
  isSelected: boolean;
  onSelect: () => void;
  onPost: (options: { scheduleDate?: Date; media?: MediaFile[] }) => void;
  onEdit: () => void;
  isEditing?: boolean;
  editText?: string;
  onEditTextChange?: (text: string) => void;
  onSaveEdit?: () => void;
  onCancelEdit?: () => void;
  isPosting?: boolean;
}

const TweetCard = ({
  tweet,
  isSelected,
  onSelect,
  onPost,
  onEdit,
  isEditing = false,
  editText = '',
  onEditTextChange,
  onSaveEdit,
  onCancelEdit,
  isPosting = false,
}: TweetCardProps) => {
  const user = useUserStore(state => state.user);
  const [isScheduleMode, setIsScheduleMode] = useState(false);
  const [scheduleDate, setScheduleDate] = useState<Date>();
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [showMediaUpload, setShowMediaUpload] = useState(false);
  const [showScheduleSelector, setShowScheduleSelector] = useState(false);

  const handlePostClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isEditing) {
      console.log('Ignoring post click - currently editing');
      return;
    }

    if (!isSelected) {
      onSelect();
      setTimeout(() => {
        handlePost();
      }, 0);
    } else {
      handlePost();
    }
  };

  const handlePost = () => {
    if (isScheduleMode && !scheduleDate) {
      toast.error('Please select a schedule date and time');
      return;
    }

    onPost({
      scheduleDate: isScheduleMode ? scheduleDate : undefined,
      media: mediaFiles.length > 0 ? mediaFiles : undefined,
    });
  };

  const handleScheduleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsScheduleMode(!isScheduleMode);
    if (!isScheduleMode) {
      setShowScheduleSelector(true);
    } else {
      setScheduleDate(undefined);
      setShowScheduleSelector(false);
    }
  };

  const handleMediaUpload = (files: MediaFile[]) => {
    setMediaFiles(prev => [...prev, ...files]);
    setShowMediaUpload(false);
    toast.success(`${files.length} media file(s) added`);
  };

  const handleRemoveMedia = (mediaId: string) => {
    setMediaFiles(prev => prev.filter(media => media.id !== mediaId));
  };

  const spanRef = useRef<HTMLSpanElement>(null);

  const handleFocus = () => {
    onSelect();
    onEdit();
    setTimeout(() => {
      spanRef.current?.focus();
      const range = document.createRange();
      const sel = window.getSelection();
      if (spanRef.current && sel) {
        range.selectNodeContents(spanRef.current);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }, 0);
  };

  const handleCancelEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onCancelEdit?.();
  };

  const getPostButtonText = () => {
    if (isPosting) return 'Posting...';
    if (isScheduleMode && scheduleDate) {
      return `Schedule`;
    }
    return 'Post Now';
  };

  return (
    <Card
      disabled={isPosting}
      className={`bg-card border border-border/50 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 p-6 cursor-pointer ${
        isSelected ? 'border-primary/50 bg-primary/5 shadow-xl' : ''
      }`}
      onClick={onSelect}
    >
      <div
        className={`flex flex-col justify-between h-full space-y-4 ${isPosting ? 'opacity-50' : ''}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src={user?.avatar ?? 'https://github.com/shadcn.png'} />
                <AvatarFallback>{user?.fullName?.charAt(0) ?? 'CN'}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{user?.fullName ?? 'Full Name'}</span>
            </div>
          </div>

          {/* Schedule Badge */}
          {isScheduleMode && scheduleDate && (
            <Badge variant="secondary" className="text-xs">
              <CalendarDays className="w-3 h-3 mr-1" />
              Scheduled
            </Badge>
          )}
        </div>

        {/* Tweet Content */}
        <div className="text-base leading-relaxed">
          <span
            ref={spanRef}
            contentEditable={isEditing}
            suppressContentEditableWarning
            className={`cursor-pointer text-sm ${
              isEditing
                ? 'bg-none text-white outline-none focus:outline-none focus:border-0 focus:ring-0 leading-normal'
                : ''
            }`}
            onClick={!isEditing ? handleFocus : undefined}
            onBlur={
              isEditing
                ? () => {
                    if (spanRef.current) {
                      onEditTextChange?.(spanRef.current.innerText);
                    }
                    onSaveEdit?.();
                  }
                : undefined
            }
          >
            {isEditing ? tweet.content : editText || tweet.content}
          </span>
        </div>

        {/* Media Preview */}
        {mediaFiles.length > 0 && (
          <div className="space-y-3">
            <div className="text-xs font-medium text-muted-foreground">
              Media ({mediaFiles.length})
            </div>
            <div className="grid grid-cols-2 gap-3">
              {mediaFiles.map(media => (
                <div key={media.id} className="relative group">
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-border/20 overflow-hidden hover:border-border/40 transition-colors">
                    {(media.type === 'image' || media.type === 'gif') && media.preview ? (
                      <img
                        src={media.preview}
                        alt="Media preview"
                        className="w-full h-full object-cover"
                      />
                    ) : media.type === 'video' && media.preview ? (
                      <video
                        src={media.preview}
                        className="w-full h-full object-cover"
                        muted
                        controls={false}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1">
                        {media.type === 'image' && (
                          <ImageIcon className="w-6 h-6 text-muted-foreground" />
                        )}
                        {media.type === 'video' && (
                          <Video className="w-6 h-6 text-muted-foreground" />
                        )}
                        {media.type === 'gif' && (
                          <FileText className="w-6 h-6 text-muted-foreground" />
                        )}
                        <span className="text-xs text-muted-foreground text-center">
                          {media.file?.name || 'Untitled'}
                        </span>
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg hover:shadow-xl"
                    onClick={e => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleRemoveMedia(media.id);
                    }}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schedule Selector */}
        {showScheduleSelector && (
          <ScheduleSelector
            selectedDate={scheduleDate}
            onDateSelect={setScheduleDate}
            onClose={() => {
              setShowScheduleSelector(false);
            }}
          />
        )}

        {/* Media Upload */}
        {showMediaUpload && (
          <MediaUpload
            onUpload={handleMediaUpload}
            onClose={() => setShowMediaUpload(false)}
            maxFiles={4 - mediaFiles.length}
          />
        )}

        {/* Actions */}
        <div className="mt-auto">
          <hr className="my-2" />
          <div className="flex items-center justify-between pt-4 border-t border-border/10">
            {/* Media and Schedule Controls */}
            <div className="flex gap-2">
              {!isEditing && (
                <>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-9 h-9 sm:w-auto sm:px-4 p-0 sm:p-2 rounded-full bg-muted/50 hover:bg-muted/80 border border-border/20 hover:border-border/40 transition-all duration-200 text-muted-foreground hover:text-foreground"
                    onClick={e => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowMediaUpload(true);
                    }}
                    disabled={mediaFiles.length >= 4}
                    title="Add media"
                  >
                    <ImageIcon className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline text-xs font-medium">Media</span>
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    className={`w-9 h-9 sm:w-auto sm:px-4 p-0 sm:p-2 rounded-full border border-border/20 hover:border-border/40 transition-all duration-200 font-medium ${
                      isScheduleMode
                        ? 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/15'
                        : 'bg-muted/50 hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                    }`}
                    onClick={handleScheduleToggle}
                    title="Schedule tweet"
                  >
                    <Clock className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline text-xs font-medium">Schedule</span>
                  </Button>
                </>
              )}
            </div>

            {/* Edit and Post Controls */}
            <div className="flex justify-end gap-2 flex-1 min-w-0 ml-4">
              {isEditing && (
                <>
                  <Button
                    id="cancel-edit"
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                    onClick={handleCancelEdit}
                    title="Cancel edit"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0 hover:bg-green-500/10 hover:text-green-500"
                    onClick={e => {
                      e.preventDefault();
                      e.stopPropagation();
                      onSaveEdit?.();
                    }}
                    title="Save edit"
                  >
                    <Save className="w-4 h-4" />
                  </Button>
                </>
              )}

              <Button
                size="sm"
                className="font-medium ml-2 px-3 sm:px-4 py-2 h-9 sm:h-10 rounded-lg transition-all duration-200 shadow-lg bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white hover:shadow-xl hover:scale-105 active:scale-95 min-w-[100px] sm:max-w-[200px] truncate"
                onClick={handlePostClick}
                disabled={isPosting || isEditing}
              >
                {isPosting ? (
                  <Loader2 className="w-4 h-4 mr-1 sm:mr-2 animate-spin" />
                ) : isScheduleMode ? (
                  <Calendar className="w-4 h-4 mr-1 sm:mr-2" />
                ) : (
                  <Send className="w-4 h-4 mr-1 sm:mr-2" />
                )}
                <span className="text-xs sm:text-sm font-medium">{getPostButtonText()}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TweetCard;
