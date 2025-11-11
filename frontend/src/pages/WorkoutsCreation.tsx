import { createTheme, TabItem, Tabs } from 'flowbite-react';
import { useState } from 'react'
import WorkoutCreationAIForm from '../components/WorkoutCreationAIForm';
import WorkoutCreationManualForm from '../components/WorkoutCreationManualForm';
import AppNavbar from '../components/AppNavbar';

export const workoutCreationFormTheme = createTheme({
  tabs: {
    tablist: {
      tabitem: {
        base: "text-md font-semibold",
        variant: {
          default: {
            base: "py-2",
            active: {
              on: "text-white bg-black",
              off: "text-black bg-gray-300 hover:text-white hover:bg-gray-600 cursor-pointer",
            }
          }
        }
      }
    },
  },
  label: {
    root: {
      base: "text-md font-semibold",
    }
  },
  select: {
    field: {
      select: {
        base: "cursor-pointer"
      },
    }
  },
  button: {
    color: {
      default: "text-md text-white bg-black hover:bg-gray-600 cursor-pointer",
      clear: "text-md text-black bg-transparent hover:text-white hover:bg-gray-600 cursor-pointer",
    }
  }
});

const WorkoutsCreation = () => {
    const [tab, setTab] = useState("ai");

  return (
    <div className="min-h-screen">
      <nav>
        <AppNavbar />
      </nav>

      <main className="flex justify-center mt-20">
        <div className="w-full max-w-2xl  p-8 bg-white border border-gray-200 rounded-lg shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Create Workout</h2>
          <Tabs
            theme={workoutCreationFormTheme.tabs}
            variant="default"
            aria-label="Workout creation tabs"
            onActiveTabChange={(tab) => setTab(tab === 0 ? "ai" : "manual")}
          >
            <TabItem
             title="AI Recommendation"
             active
            >
              <WorkoutCreationAIForm />
            </TabItem>
            <TabItem title="Manual">
              <WorkoutCreationManualForm />
            </TabItem>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

export default WorkoutsCreation