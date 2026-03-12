import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className="flex justify-between items-center  shadow p-7">
        <h1 className="font-bold text-2xl text-slate-800">
          <Link to={"/"}>Recipe sharing Platform</Link>
        </h1>
        <h1 className="font-bold text-xl text-gray-800">
          <Link to={"/profile"}>profile</Link>
        </h1>
      </div>

     <div>
        <div className="flex flex-col gap-10 m-20">
             <label htmlFor="">Title: 
        <input className="shadow p-4 border border-blue-400 rounded-2xl" type="text" placeholder="title" name="Title" />
      </label>
      <label htmlFor="">Author: 
           <input className="shadow p-4 border border-blue-400 rounded-2xl" type="text" placeholder=" author" name="Author" />
      </label>
      <label htmlFor="">List of Ingredient
        <input className="shadow p-4 border border-blue-400 rounded-2xl"
          type="text"
          placeholder="list of ingredient"
          name="List Of Ingredients"
        />
      </label>
      <label htmlFor="">Preparation
        <input className="shadow p-4 border border-blue-400 rounded-2xl" type="text" placeholder="preparation-steps" name="Preparation" />
      </label>
      <label htmlFor="">Description
        <input className="shadow p-4 border border-blue-400 rounded-2xl" type="text" placeholder="description" name="Description" />
      </label>

      <label htmlFor="">Upload
        <input className="shadow p-4 border border-blue-400 rounded-2xl"  type="file" name="upload" id="" />
      </label>
        <button className="bg-amber-800 text-2xl rounded-2xl">Add</button>
        </div>
     </div>
    </>
  );
};

export default Home;
