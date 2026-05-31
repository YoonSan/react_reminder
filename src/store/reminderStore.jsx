import { create } from 'zustand'

const useReminderStore = create(
     persist(
    (set) => ({
        reminder: [],
        addReminder: (data) => 
        {set((state) => ({ reminders: state.reminders.push}))},
        updateReminder: () =>{},
        deleteReminder: () => {},
        getReminder: () => {},
    }),
    {
        name: "reminder"
    }
)
);