//import React from 'react';

const SelectedCard = ({ player, removePlayer }) => {
  const handleRemove = () => {
    removePlayer(player);
  };
  return (
    <div className="mt-5 border-2 border-gray-300 rounded-xl p-3 flex justify-between items-center">
      <div className="flex items-center">
        <img
          src={player.player_image}
          alt=""
          className=" w-[50px] h-[50px] rounded-xl"
        />
        <div className="ml-2">
          <h1>{player.player_name}</h1>
          <p className="text-xs">{player.playing_role}</p>
        </div>
      </div>
      <div onClick={handleRemove}>
        <img src="https://i.ibb.co.com/6RYPb8W9/delete.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
