import React from 'react'
import{MenuList} from '../helpers/MenuList'
import MenuItems from '../components/MenuItems';
import '../styles/Menu.css';
import { MenuItem } from '@mui/material';

function Menu() {
  return (
    <div className='menu'>
         <h1 className='menutittle'>Featured Books</h1>
         <div className='menuList'> 
            {MenuList.map((menuItem,key, ) =>{
            return(
             <MenuItems 
             key={key}
             image={menuItem.image} 
             name={menuItem.title} 
             author={menuItem.author}
             price={menuItem.price}
             />
            );
         } )}
         
         </div>


         </div>
    
   
  );
}

export default Menu;
