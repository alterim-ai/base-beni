"use client";
import { useState } from "react";
export const useSetting = () => {
  const [leftBarMenu, setLeftBarMenu] = useState<
    "settings" | "memorycore" | "web3"
  >("settings");

  const [currentView, setCurrentView] = useState<"pip" | "split">("pip");
  const [currentBackground, setCurrentBackground] = useState<
    "beach" | "cafe" | "forest"
  >("beach");

  const changeLeftBarMenu = (menu: "settings" | "memorycore" | "web3") => {
    setLeftBarMenu(menu);
  };

  return {
    leftBarMenu,
    changeLeftBarMenu,
    currentView,
    setCurrentView,
    currentBackground,
    setCurrentBackground,
  };
};
