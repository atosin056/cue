import { createContext, ReactNode, useContext, useState } from "react";

import type { Course, Timetables } from "../components/courseInputs";

export type OnboardingData = {
  email: string;
  otpCode: string;
  firstname: string;
  lastname: string;
  level: string;
  timetables: Timetables;
  courses: Course[];
  whatsappNumber: string;
  pairingCode: string;
  gpaGoal: string;
  monitoringGroup: string;
};

type OnboardingContextValue = {
  data: OnboardingData;
  updateData: (patch: Partial<OnboardingData>) => void;
  resetData: () => void;
};

const initialData: OnboardingData = {
  email: "",
  otpCode: "",
  firstname: "",
  lastname: "",
  level: "",
  timetables: { classes: null, exam: null },
  courses: [],
  whatsappNumber: "",
  pairingCode: "",
  gpaGoal: "",
  monitoringGroup: "",
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(initialData);

  const updateData = (patch: Partial<OnboardingData>) => {
    setData((current) => ({ ...current, ...patch }));
  };

  const resetData = () => setData(initialData);

  return (
    <OnboardingContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}
