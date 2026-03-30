"use client";

import React, { useState, useEffect } from "react";

const LocalTime = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-GB", { 
        hour: "2-digit", 
        minute: "2-digit",
        hour12: false 
      }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-stage h-8 px-4 rounded-full flex items-center justify-center">
      <span className="text-[10px] font-medium text-black">
        {time}
      </span>
    </div>
  );
};

export default LocalTime;
