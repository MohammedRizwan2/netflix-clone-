import _React, { createContext, useContext, useState, ReactNode } from 'react';

// 1. Define the interface properly
interface MyListContextType {
  myList: any[];
  addToItems: (movie: any) => void;
  removeFromItems: (id: number | string) => void;
}

// 2. Pass the interface to createContext
// Ensure there's no typo between the < > brackets
const MyListContext = createContext<MyListContextType | undefined>(undefined);

export const MyListProvider = ({ children }: { children: ReactNode }) => {
  const [myList, setMyList] = useState<any[]>([]);

  const addToItems = (movie: any) => {
    setMyList((prev) => {
      const isExist = prev.find((item) => item.id === movie.id);
      if (!isExist) return [...prev, movie];
      return prev;
    });
  };

  const removeFromItems = (id: number | string) => {
    setMyList((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    // 3. Ensure "value" receives exactly what the interface defines
    <MyListContext.Provider value={{ myList, addToItems, removeFromItems }}>
      {children}
    </MyListContext.Provider>
  );
};

export const useMyList = () => {
  const context = useContext(MyListContext);
  if (!context) {
    throw new Error("useMyList must be used within a MyListProvider");
  }
  return context;
};