import { useEffect, useState } from "react";
import { getCookieValue } from "@/utils/cookie";

export const useUser = () => {
  const [user, setUser] = useState(null);
  const [memoryCores, setMemoryCores] = useState([]);
  useEffect(() => {
    const token = getCookieValue("beni_auth_token");
    fetch("/api/memorycore/list", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.success) {
          setMemoryCores(data.memoryCores);
        }
      });
  }, []);
  return {
    user,
    memoryCores,
  };
};
