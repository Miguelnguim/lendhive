'use client';

import { TbBeach, TbMountain, TbPool } from "react-icons/tb";
import Container from "../Container";
import { GiBarn, GiBoatFishing, GiCactus, GiCastle, GiCaveEntrance, GiForestCamp, GiIsland, GiWindmill } from "react-icons/gi";
import { MdOutlineVilla } from "react-icons/md";
import CategoryBox from "../CategoryBox";
import { usePathname, useSearchParams } from "next/navigation";
import { FaSkiing } from "react-icons/fa";
import { BsSnow } from "react-icons/bs";
import { IoDiamond } from "react-icons/io5";

export const categories = [
   {
    label:'Beach',
    icon:TbBeach,
    description:'this equipement is close to the beach!'
   },
   {
    label:'Windmills',
    icon:GiWindmill,
    description:'this equipement has windmills!'
   },
   {
    label:'Modern',
    icon:MdOutlineVilla,
    description:'this equipement is modern!'
   },
   {
    label:'Countryside',
    icon:TbMountain,
    description:'this equipement in the countryside!'
   },
   {
    label:'Pools',
    icon:TbPool,
    description:'this equipement has a pool!'
   },
   {
    label:'Lake',
    icon:GiBoatFishing,
    description:'this equipement is close a lake!'
   },
   {
    label:'skiing',
    icon:FaSkiing,
    description:'this equipement has skiing activities!'
   },
   {
    label:'Castles',
    icon:GiCastle,
    description:'this equipement is in a castle!'
   },
   {
    label:'Camping',
    icon:GiForestCamp,
    description:'this equipement in camping!'
   },
   {
    label:'Artic',
    icon:BsSnow,
    description:'this equipement is modern!'
   },
   {
    label:'cave',
    icon:GiCaveEntrance,
    description:'this equipement in a cave!'
   },

   {
    label:'Dessert',
    icon:GiCactus,
    description:'this equipement is in the dessert!'
   },
   {
    label:'Barns',
    icon:GiBarn,
    description:'this equipement is in the barn!'
   },
   {
    label:'Lux',
    icon:IoDiamond,
    description:'this equipement is luxurious!'
   },
   {
    label:'Island',
    icon:GiIsland,
    description:'this equipement is on an island!'
   },

]

const Categories = () => {
    const params = useSearchParams();
    const category = params?.get('category');
    const pathname = usePathname();
    const isMainPage = pathname === '/';

    if (!isMainPage) {
        return null;
      }

    return (
        <Container>
        <div
          className="
            pt-4
            flex 
            flex-row 
            items-center 
            justify-between
            overflow-x-auto
          "
        >
          {categories.map((item) => (
            <CategoryBox 
              key={item.label}
              label={item.label}
             selected={category === item.label}
              icon={item.icon}
              
            />
          ))}
        </div>
      </Container>
  
    );
}

export default Categories;