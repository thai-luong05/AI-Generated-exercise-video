import { Card, createTheme, Dropdown, DropdownItem } from "flowbite-react"
import { AppNavbar } from "../components/AppNavbar"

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
      base: "text-center text-lg font-semibold border-gray-400 !shadow-none hover:text-white hover:!bg-primary-600"
    }
  }
});

const ExerciseLibrary = () => {
  const exercises = [
    "Cardio",
    "Flexibility",
    "Strength Training",
    "Strength Training",
    "Cardio",
    "Flexibility",
    "Strength Training",
    "Strength Training",
    "Cardio",
    "Flexibility",
    "Strength Training",
    "Strength Training",
  ];

  return (
    <div className="min-h-screen">
        <nav>
          <AppNavbar />
        </nav>

        <main className="pt-12 px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold">
              Exercise Library
            </h1>

            {/* Filter */}
            <Dropdown
              label="Filter"
              theme={exerciseLibraryTheme.dropdown}
              inline
              dismissOnClick={true}
            >
              <DropdownItem>All</DropdownItem>
              <DropdownItem>Cardio</DropdownItem>
              <DropdownItem>Strength</DropdownItem>
              <DropdownItem>Flexibility</DropdownItem>
            </Dropdown>
          </div>

          {/* Exercise Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6">
            {exercises.map((exercise, index) => (
              <Card
                key={index}
                href="#"
                theme={exerciseLibraryTheme.card}
                className="py-10"
              >
                {exercise}
              </Card>
            ))}
        </div>
        </main>
    </div>
  )
}

export default ExerciseLibrary