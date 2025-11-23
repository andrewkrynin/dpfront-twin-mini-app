'use client';

import { Button, Card } from '@dpfront/ui';
import { Clock, X } from 'lucide-react';
import { toast } from 'sonner';

import { useState } from 'react';

interface ScheduleSelectorProps {
  selectedDate?: Date;
  onDateSelect: (date: Date) => void;
  onClose: () => void;
}

export const ScheduleSelector = ({
  selectedDate,
  onDateSelect,
  onClose,
}: ScheduleSelectorProps) => {
  const [date, setDate] = useState(
    selectedDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0]
  );
  const [time, setTime] = useState(
    selectedDate
      ? selectedDate.toTimeString().slice(0, 5)
      : new Date(new Date().getTime() + 60 * 60 * 1000).toTimeString().slice(0, 5)
  );

  const handleSchedule = () => {
    if (!date || !time) {
      toast.error('Please select both date and time');
      return;
    }

    const scheduledDate = new Date(`${date}T${time}`);
    const now = new Date();

    if (scheduledDate <= now) {
      toast.error('Scheduled time must be in the future');
      return;
    }

    onDateSelect(scheduledDate);
    onClose();
    toast.success('Tweet scheduled successfully');
  };

  const getQuickScheduleOptions = () => {
    const now = new Date();
    const options = [
      { label: 'In 1 hour', date: new Date(now.getTime() + 60 * 60 * 1000) },
      {
        label: 'Tomorrow 9 AM',
        date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 9, 0),
      },
      { label: 'Next week', date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000) },
    ];
    return options;
  };

  const handleQuickSchedule = (scheduledDate: Date) => {
    setDate(scheduledDate.toISOString().split('T')[0] || '');
    setTime(scheduledDate.toTimeString().slice(0, 5));
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Schedule Tweet
        </h3>
        <Button size="sm" variant="ghost" className="p-1 h-6 w-6" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {/* Custom Date and Time */}
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground">Time</label>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Date</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button size="sm" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
            Cancel
          </Button>
          <Button size="sm" onClick={handleSchedule} disabled={!date || !time} className="flex-1">
            Schedule Tweet
          </Button>
        </div>
      </div>
    </Card>
  );
};
