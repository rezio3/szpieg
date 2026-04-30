import * as React from "react";

const PlaceItem = ({ name }: { name: string }) => {
  return (
    <div>
      <span className="place-txt">{name}</span>
    </div>
  );
};

export default PlaceItem;
