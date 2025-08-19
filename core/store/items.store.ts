import { create } from 'zustand/react';
import { getItems } from '../actions/index';
export interface ItemsResponse {
    id:          number;
    name:        string;
    description: string;
    created_at:  Date;
}

interface ItemsState {
    items: ItemsResponse[];

    setItems: (items: ItemsResponse[]) => Promise<void>;
}

export const useItemsStore = create<ItemsState>()((set) => ({
    items: [],
    setItems: async (items) => {
        set(() => ({ items: items }));
    }
}));
