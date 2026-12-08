import { useState } from "react";
export default function Sidebar(){
    const[activeLink,setActiveLink]=useState("Dashboard");
    const navItems=[{name:"Dashboard",href:"#dashboard"},{name:"My Tasks",herf:"#tasks"},{name:"Projects",herf:"#projects"},{name:"Team",herf:"#team"}];
    return(
        <aside className="w-full shrink-0 bg-slate-950 p-4 text-white md:h-screen md:w-64 md:p-6 md:top-0 flex flex-col md:sticky">
            <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold shadow-xl shadow-blue-900">T</div> 
                 <div>
                 <h1 className=" text-xl font-bold tracking-wide  ">Taskflow</h1>
                 <p className="text-xs text-slate-400">Work Management </p>
                </div> 
            </div>
            <div className="mb-7 rounded-xl bordrer border-slate-800 bg-slate-900 p-3">
                <p className=" text-xs  text-slate-400 mb-1">WORKSPACE</p>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gsp-3">
                    <div className="h-8 w-8 rounded-lg bg-purple-500/25 text-center leading-8 text-purple-400">W</div>
                    <span className="text-sm font-medium">My Workspace</span>
                </div>
            </div>
            </div>
            
            <nav className="flex flex-wrap gap-2 md:flex-col ">
                <p className="mb-2 hideen px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 md:block">Menu</p>
                {navItems.map((item)=>(
                    <a
                    key={item.name}
                    herf={item.herf}
                    onClick={()=>setActiveLink(item.name)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3
                     text-sm font-medium transition-all duration-200 ${activeLink== item.name ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                        :"text-slate-400 hover:bg-slate-900 hover:text-white"}`}>{item.name}</a>
                ))}

            </nav>
            <div className="mt-8 border-t border-slate-800 pt-5 md:mt-auto">
                <div className="mb-4 rounded-xl bg-linear-to-br from-blue-600/50 to-purple-600/20 p-4">
                <p className="text-sm font-semibold">Need help?</p>
                <p className="mt-1 text-xs  leading-5 text-slate-300">Stay organized and manage your tasks easily.</p>
                </div>
                <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-800">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">A</div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold ">My Account</p>
                        <p className="text-xs text-slate-400">Free Plan</p>
                    </div>
                    <span className="text-slate-400">...</span>
                </div>
            </div>


        </aside>
    );
}