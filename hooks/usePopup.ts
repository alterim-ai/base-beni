"use client";
import { useState } from "react";
export const usePopup = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(true);
  const [popupType, setPopupType] = useState<
    "gift" | "settings" | "mint_beni" | null
  >("mint_beni");

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return {
    isPopupOpen,
    openPopup,
    closePopup,
    popupType,
    setPopupType,
  };
};
