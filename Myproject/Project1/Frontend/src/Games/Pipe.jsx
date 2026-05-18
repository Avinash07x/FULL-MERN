import React from 'react';

const Pipe = ({ left, height, gap }) => {
  return (
    <>
      <div
        className="bg-green-600 absolute w-12"
        style={{ height: `${height}px`, left: `${left}px`, top: 0 }}
      />
      <div
        className="bg-green-600 absolute w-12"
        style={{ height: `600px`, top: `${height + gap}px`, left: `${left}px` }}
      />
    </>
  );
};

export default Pipe;
