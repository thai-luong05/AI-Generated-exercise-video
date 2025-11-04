import { Card, createTheme, Dropdown, DropdownItem } from "flowbite-react"
import { AppNavbar } from "../components/AppNavbar"
import { useState } from "react";

const exerciseLibraryTheme = createTheme({
  dropdown: {
    floating: {
      item: {
        base: "text-black hover:text-white hover:!bg-primary-600"
      }
    }
  },
  card: {
    root: {
      base: "p-8 text-center text-lg font-semibold border-gray-400 !shadow-none hover:text-white hover:!bg-primary-600"
    }
  }
});

const ExerciseLibrary: React.FC = () => {
  const [filter, setFilter] = useState("all");

  const exercises = [
    { label: "Cardio", type: "cardio", onClick: () => { } },
    { label: "Flexibility", type: "flexibility", onClick: () => { } },
    { label: "Strength Training", type: "strength", onClick: () => { } },
    { label: "Strength Training", type: "strength", onClick: () => { } },
    { label: "Cardio", type: "cardio", onClick: () => { } },
    { label: "Flexibility", type: "flexibility", onClick: () => { } },
    { label: "Strength Training", type: "strength", onClick: () => { } },
    { label: "Strength Training", type: "strength", onClick: () => { } },
    { label: "Cardio", type: "cardio", onClick: () => { } },
    { label: "Flexibility", type: "flexibility", onClick: () => { } },
    { label: "Strength Training", type: "strength", onClick: () => { } },
    { label: "Strength Training", type: "strength", onClick: () => { } },
  ];

    const filteredExercises = filter === "all"
      ? exercises
      : exercises.filter((exercise) => exercise.type === filter);

    function capitalize (text: string) {
      return text.charAt(0).toUpperCase() + text.slice(1);
    }
    

  return (
    <div className="min-h-screen">
        <nav>
          <AppNavbar />
        </nav>

        <main className="max-w-7xl mx-auto p-8 pt-20 px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold">
              Exercise Library {filter !== "all" && `- ${capitalize(filter)}`}
            </h1>

            {/* Filter */}
            <Dropdown
              label="Filter"
              theme={exerciseLibraryTheme.dropdown}
              inline
              dismissOnClick={true}
            >
              <DropdownItem onClick={() => setFilter("all")}>All</DropdownItem>
              <DropdownItem onClick={() => setFilter("cardio")}>Cardio</DropdownItem>
              <DropdownItem onClick={() => setFilter("strength")}>Strength</DropdownItem>
              <DropdownItem onClick={() => setFilter("flexibility")}>Flexibility</DropdownItem>
            </Dropdown>
          </div>

          {/* Exercise Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6">
            {filteredExercises.map((exercise, index) => (
              <Card
                key={index}
                href="#"
                theme={exerciseLibraryTheme.card}
                className="py-10"
                onClick={exercise.onClick}
              >
                {exercise.label}
              </Card>
            ))}
        </div>
        </main>
    </div>
  )
}

export default ExerciseLibrary