import { create } from 'zustand'

interface AppState {
    activeTab: "new" | "in_review" | "approved";
    selectedBorrowerId: string | null;
    setActiveTab: (tab: "new" | "in_review" | "approved") => void;
    setSelectedBorrowerId: (id: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
    activeTab: "new",
    selectedBorrowerId: null,
    setActiveTab: (tab) => set({ activeTab: tab }),
    setSelectedBorrowerId: (id) => set({ selectedBorrowerId: id }),
}))
