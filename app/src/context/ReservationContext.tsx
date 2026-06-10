// app/src/context/ReservationContext.tsx
import React, { createContext, ReactNode, useContext, useState } from "react";

// 🔔 예약 데이터의 명확한 타입 정의
export interface ReservationData {
  carName: string;
  location: string;
  period: string;
  totalPrice: number;
  reservedAt: string;
}

interface ReservationContextType {
  currentReservation: ReservationData | null;
  saveReservation: (data: ReservationData) => void;
  clearReservation: () => void;
}

const ReservationContext = createContext<ReservationContextType | undefined>(
  undefined,
);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [currentReservation, setCurrentReservation] =
    useState<ReservationData | null>(null);

  const saveReservation = (data: ReservationData) => {
    setCurrentReservation(data);
  };

  const clearReservation = () => {
    setCurrentReservation(null);
  };

  return (
    <ReservationContext.Provider
      value={{ currentReservation, saveReservation, clearReservation }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error(
      "useReservation은 ReservationProvider 안에서만 사용할 수 있습니다.",
    );
  }
  return context;
}
