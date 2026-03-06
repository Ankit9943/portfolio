import React from "react";

const Wrapper = ({ children, className }) => {
  return (
    <div
      className={`mx-auto min-h-screen w-full max-w-4xl bg-white text-neutral-900 transition-colors duration-300 dark:bg-neutral-900 ${className}`}
    >
      {children}
    </div>
  );
};

export default Wrapper;
