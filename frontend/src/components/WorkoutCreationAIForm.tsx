import { Label, Select, Textarea, Button } from 'flowbite-react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { workoutCreationFormTheme } from '../pages/WorkoutsCreation';

export const WorkoutFocusOptions = {
  Strength: "Strength",
  Cardio: "Cardio",
  Flexibility: "Flexibility",
  Endurance: "Endurance"
}

export const WorkoutIntensityOptions = {
  Low: "Low",
  Moderate: "Moderate",
  High: "High"
}

export const WorkoutDurationOptions = {
  15: "15 minutes",
  30: "30 minutes",
  45: "45 minutes",
  60: "60 minutes"
}

export const WorkoutFrequencyOptions = {
  2: "2x per week",
  3: "3x per week",
  5: "5x per week",
  7: "7x per week"
}

export const WorkoutEquipmentOptions = {
  None: "None",
  Dumbbells: "Dumbbells",
  ResistanceBands: "Resistance Bands",
  FullGym: "Full Gym"
}

const WorkoutCreationAIForm = () => {
  const [workoutFocusOption, setWorkoutFocusOptions] = useState("");
  const [workoutIntensityOption, setWorkoutIntensityOptions] = useState("");
  const [workoutDurationOption, setWorkoutDurationOptions] = useState("");
  const [workoutFrequencyOption, setWorkoutFrequencyOptions] = useState("");
  const [workoutEquipmentOption, setWorkoutEquipmentOptions] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");

  function handleGenerateWorkout(event: React.FormEvent) {
    event.preventDefault();
    alert("Generate pressed.");
  }

  return (
    <form className="flex flex-col gap-5">
      {/* Focus */}
      <div>
        <Label 
          htmlFor="focus"
          theme={workoutCreationFormTheme.label}
        >
          What is the focus of your workout?
        </Label>
        <Select 
          id="focus" 
          required
          theme={workoutCreationFormTheme.select}
          onChange={(e) => setWorkoutFocusOptions(e.target.value)}
        >
          <option selected disabled>-</option>
          {Object.entries(WorkoutFocusOptions).map(([key, value]) => (
            <option key={key}>{value}</option>
          ))}
        </Select>
      </div>

      {/* Intensity */}
      <div>
        <Label 
          htmlFor="intensity"
          theme={workoutCreationFormTheme.label}
        >
          Intensity level
        </Label>
        <Select 
          id="intensity" 
          required
          theme={workoutCreationFormTheme.select}
          onChange={(e) => setWorkoutIntensityOptions(e.target.value)}
        >
          <option selected disabled>-</option>
          {Object.entries(WorkoutIntensityOptions).map(([key, value]) => (
            <option key={key}>{value}</option>
          ))}
        </Select>
      </div>

      {/* Duration */}
      <div>
        <Label 
          htmlFor="duration"
          theme={workoutCreationFormTheme.label}
        >
          Duration
        </Label>
        <Select 
          id="duration"
          required
          theme={workoutCreationFormTheme.select}
          onChange={(e) => setWorkoutDurationOptions(e.target.value)}
        >
          <option selected disabled>-</option>
          {Object.entries(WorkoutDurationOptions).map(([key, value]) => (
            <option key={key}>{value}</option>
          ))}
        </Select>
      </div>

      {/* Frequency */}
      <div>
        <Label 
          htmlFor="frequency"
          theme={workoutCreationFormTheme.label}
        >
          Frequency
        </Label>
        <Select 
          id="frequency"
          required
          theme={workoutCreationFormTheme.select}
          onChange={(e) => setWorkoutFrequencyOptions(e.target.value)}
        >
          <option selected disabled>-</option>
          {Object.entries(WorkoutFrequencyOptions).map(([key, value]) => (
            <option key={key}>{value}</option>
          ))}
        </Select>
      </div>

      {/* Equipment */}
      <div>
        <Label 
          htmlFor="equipment"
          theme={workoutCreationFormTheme.label}
        >
          Equipment
        </Label>
        <Select 
          id="equipment"
          required
          theme={workoutCreationFormTheme.select}
          onChange={(e) => setWorkoutEquipmentOptions(e.target.value)}
        >
          <option selected disabled>-</option>
          {Object.entries(WorkoutEquipmentOptions).map(([key, value]) => (
            <option key={key}>{value}</option>
          ))}
        </Select>
      </div>

      {/* Additional Info */}
      <div>
        <Label 
          htmlFor="additional"
          theme={workoutCreationFormTheme.label}
        >
          Additional Information
        </Label>
        <Textarea
          id="additional"
          placeholder="Describe any additional goals you want this workout to focus on."
          rows={4}
          onChange={(e) => setAdditionalInfo(e.target.value)}
        />
      </div>

      <div className="flex justify-end">
        <Button 
          type="submit"
          color="default"
          theme={workoutCreationFormTheme.button}
          onClick={handleGenerateWorkout}
        >
          Generate
          <ArrowRight/>
        </Button>
      </div>
    </form>
  );
}

export default WorkoutCreationAIForm