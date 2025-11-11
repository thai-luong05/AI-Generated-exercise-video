import { Label, TextInput, Select, Button } from 'flowbite-react';
import { ArrowRight, Check, Pencil, CirclePlus, Trash, X } from 'lucide-react';
import { useState } from 'react'
import { workoutCreationFormTheme } from '../pages/WorkoutsCreation';

type Day = {
  id: number;
  name: string;
  time?: string;
};

type ContentItem = {
  id: number;
  time: string;
  title: string;
  details?: string;
};

const WorkoutCreationManualForm = () => {
  const [title, setTitle] = useState<string>("");
  const [days, setDays] = useState<Day[]>([]);
  const [contents, setContents] = useState<ContentItem[]>([]);
  const [addingDay, setAddingDay] = useState<boolean>(false);
  const [editingDay, setEditingDay] = useState<Day | null>(null);
  const [newDay, setNewDay] = useState<string>("");
  const [newTime, setNewTime] = useState<string>("");
  const [addingContent, setAddingContent] = useState<boolean>(false);
  const [editingContent, setEditingContent] = useState<ContentItem | null>(null);
  const [newContentTime, setNewContentTime] = useState<string>("");
  const [newContentTitle, setNewContentTitle] = useState<string>("");
  const [newContentDetails, setNewContentDetails] = useState<string>("");

  const weekdays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const availableDays = weekdays.filter(
    (weekday) => !days.some((day) => day.name === weekday) || editingDay?.name === weekday
  );

  function handleStartAddDay() {
    setEditingDay(null);
    setNewDay("");
    setNewTime("");
    setAddingDay(true);
  };

  function handleAddOrUpdateDay() {
    if (!newDay) {
      return;
    }

    if (editingDay) {
      setDays((prev) =>
        prev.map((day) =>
          day.id === editingDay.id ? { ...day, name: newDay, time: newTime || undefined } : day
        )
      );
    } 
    else {
      setDays((prev) => [
        ...prev,
        { id: Date.now(), name: newDay, time: newTime || undefined },
      ]);
    }

    setAddingDay(false);
    setEditingDay(null);
    setNewDay("");
    setNewTime("");
  };

  function handleEditDay(day: Day) {
    setEditingDay(day);
    setNewDay(day.name);
    setNewTime(day.time ?? "");
    setAddingDay(true);
  };

  function handleDeleteDay(id: number) {
    setDays((prev) => prev.filter((day) => day.id !== id));

    if (editingDay?.id === id) {
      handleCancelDay();
    }
  };

  function handleCancelDay() {
    setAddingDay(false);
    setEditingDay(null);
    setNewDay("");
    setNewTime("");
  };

  function handleStartAddContent() {
    setEditingContent(null);
    setNewContentTime("");
    setNewContentTitle("");
    setNewContentDetails("");
    setAddingContent(true);
  };

  function handleAddOrUpdateContent(){
    if (!newContentTime || !newContentTitle) {
      return;
    }

    if (editingContent) {
      setContents((prev) =>
        prev.map((content) =>
          content.id === editingContent.id
            ? { ...content, time: newContentTime, title: newContentTitle, details: newContentDetails || undefined }
            : content
        )
      );
    } 
    else {
      setContents((prev) => [
        ...prev,
        {
          id: Date.now(),
          time: newContentTime,
          title: newContentTitle,
          details: newContentDetails || undefined,
        },
      ]);
    }

    setAddingContent(false);
    setEditingContent(null);
    setNewContentTime("");
    setNewContentTitle("");
    setNewContentDetails("");
  };

  function handleEditContent(item: ContentItem) {
    setEditingContent(item);
    setNewContentTime(item.time);
    setNewContentTitle(item.title);
    setNewContentDetails(item.details ?? "");
    setAddingContent(true);
  };

  function handleDeleteContent(id: number) {
    setContents((prev) => prev.filter((content) => content.id !== id));

    if (editingContent?.id === id) {
      handleCancelContent();
    }
  };

  function handleCancelContent() {
    setAddingContent(false);
    setEditingContent(null);
    setNewContentTime("");
    setNewContentTitle("");
    setNewContentDetails("");
  };

  function handleGenerateWorkout(event: React.FormEvent) {
    event.preventDefault();

    if (!title.trim()) {
      alert("Please enter a workout title.");
      return;
    }
    
    alert("Generate pressed.");
  };

  return (
    <form
      onSubmit={handleGenerateWorkout}
      className="w-full max-w-2xl"
    >
      <h2 className="mb-4 text-lg font-semibold">Confirm Workout</h2>

      {/* Title */}
      <div className="mb-4">
        <Label 
          htmlFor="title"
          theme={workoutCreationFormTheme.label}
        >
          Title
        </Label>
        <TextInput
          id="title"
          type="text"
          placeholder="Enter workout title."
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        />
      </div>

      {/* Days */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <Label theme={workoutCreationFormTheme.label}>Days</Label>
          <Button
            theme={workoutCreationFormTheme.button}
            color="clear"
            disabled={availableDays.length === 0}
            onClick={handleStartAddDay}
          >
            <CirclePlus />
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          {days.length === 0 && (
            <div className="text-sm">No days yet. Click + to add.</div>
          )}

          {days.map((day) => (
            <div
              key={day.id}
              className="flex items-center justify-between px-3 py-2 bg-gray-200 rounded-lg"
            >
              <div>
                <p className="text-md">{day.name}</p>
                {day.time && <p className="text-sm">{day.time}</p>}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  theme={workoutCreationFormTheme.button}
                  color="clear"
                  size="xs"
                  aria-label={`Delete ${day.name}`}
                  onClick={() => handleDeleteDay(day.id)}
                >
                  <Trash size={22} />
                </Button>

                <Button
                  theme={workoutCreationFormTheme.button}
                  color="clear"
                  size="xs"
                  aria-label={`Edit ${day.name}`}
                  onClick={() => handleEditDay(day)}
                >
                  <Pencil size={22} />
                </Button>
              </div>
            </div>
          ))}

          {/* Add/Edit day UI */}
          {addingDay && (
            <div className="flex flex-col gap-2 p-2 bg-gray-200 rounded-lg border border-dashed border-gray-300">
              <Select
                value={newDay}
                onChange={(event: React.ChangeEvent<HTMLSelectElement>) =>
                  setNewDay(event.target.value)
                }
              >
                <option value="">Select day</option>
                {availableDays.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </Select>

              <TextInput
                placeholder="Optional time (e.g. 8:30 am)"
                value={newTime}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                  setNewTime(event.target.value)
                }
              />

              <div className="flex justify-end gap-2">
                <Button 
                  theme={workoutCreationFormTheme.button}
                  color="clear" 
                  size="xs" 
                  onClick={handleCancelDay}
                >
                  <X size={22} />
                </Button>
                <Button
                  theme={workoutCreationFormTheme.button}
                  color="clear"
                  size="xs"
                  onClick={handleAddOrUpdateDay}
                  disabled={!newDay}
                >
                  <Check size={22} />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Contents */}
      <div className="mb-4">
        <div className=" flex items-center justify-between mb-2">
          <Label theme={workoutCreationFormTheme.label}>Contents</Label>
          <Button
            theme={workoutCreationFormTheme.button}
            color="clear"
            onClick={handleStartAddContent}
          >
            <CirclePlus />
          </Button>
        </div>

        <div className="flex flex-col gap-2">
          {contents.length === 0 && (
            <div className="text-sm">No content yet. Click + to add.</div>
          )}

          {contents.map((content) => (
            <div key={content.id} className="flex items-center justify-between px-3 py-2 bg-gray-200 rounded-lg">
              <div className="w-1/5 text-md">{content.time}</div>

              <div className="flex-1">
                <p className="text-md">{content.title}</p>
                {content.details && <p className="text-sm">{content.details}</p>}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  theme={workoutCreationFormTheme.button}
                  color="clear"
                  size="xs"
                  aria-label={`Delete ${content.title}`}
                  onClick={() => handleDeleteContent(content.id)}
                >
                  <Trash size={22} />
                </Button>

                <Button
                  theme={workoutCreationFormTheme.button}
                  color="clear"
                  size="xs"
                  aria-label={`Edit ${content.title}`}
                  onClick={() => handleEditContent(content)}
                >
                  <Pencil size={22} />
                </Button>
              </div>
            </div>
          ))}

          {/* Add/Edit content UI */}
          {addingContent && (
            <div className="flex flex-col gap-2 p-2 bg-gray-200 rounded-lg border border-dashed border-gray-300">
              <TextInput
                placeholder="Time (e.g. 0:00)"
                value={newContentTime}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNewContentTime(e.target.value)
                }
              />
              <TextInput
                placeholder="Exercise title (e.g. Warm Up)"
                value={newContentTitle}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNewContentTitle(e.target.value)
                }
              />
              <TextInput
                placeholder="Equipment or notes (optional)"
                value={newContentDetails}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNewContentDetails(e.target.value)
                }
              />

              <div className="flex justify-end gap-2">
                <Button 
                  theme={workoutCreationFormTheme.button}
                  color="clear" 
                  size="xs" 
                  onClick={handleCancelContent}
                >
                  <X size={22} />
                </Button>
                <Button
                  theme={workoutCreationFormTheme.button}
                  color="clear"
                  size="xs"
                  onClick={handleAddOrUpdateContent}
                  disabled={!newContentTime || !newContentTitle}
                >
                  <Check size={22} />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Generate */}
      <div className="flex justify-end">
        <Button 
          type="submit"
          theme={workoutCreationFormTheme.button}
          color="default"
          onClick={handleGenerateWorkout}
        >
          Generate
          <ArrowRight/>
        </Button>
      </div>
    </form>
  );
}

export default WorkoutCreationManualForm