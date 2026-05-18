import React from 'react';

const Bird = ({ top }) => {
  return (
    <div
      className="bg-yellow-400 absolute left-20 w-10 h-10 rounded-full border-2 border-black"
      style={{ top }}
    ></div>
  );
};

export default Bird;
