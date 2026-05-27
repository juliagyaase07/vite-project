import React from 'react'

type MenuItemProps = {
  image: string;
  name: string;
  author: string;
  price: number;
};

function MenuItems({ image, name, author, price}: MenuItemProps) {
  return (
    <div className='menuItem'>
        <div style={{backgroundImage: `url(${image})`}}></div>
        <h1>{name}</h1>
        <h2>{author}</h2>
        <p>${price}</p>
      
    </div>
  );
}

export default MenuItems;
