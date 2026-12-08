export default function Header(){
    const today=new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
    return(
        <header className="flex flex-wrap items-center justify-between border-b border-slate-200 bg-white px-8 py-5 gap-5 sm:px-8">
            <div>
                <h2 className="text-xl font-bold text-slate-900">Dashboard</h2>
                <p className="mt-1 text-sm text-slate-500">Welcome back ! here your workspace.</p>
            </div>
            <div className="flex items-center gap-4">
                <p className="hidden text-sm text-slate-500 sm:block">{today}</p>
                <button 
                type="button"
                className="relative rounded-full bg-slate-100 p-2 transition hover:bg-slate-300"
                aria-label="Notification">
                    <span className="text-lg">🛎️</span>
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
                </button>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white"> A </div>
                
            </div>
        </header>
    );
}