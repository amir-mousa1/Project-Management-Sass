export default function StatCard({title,value,description ,color="blue"}){
    const colors = {
        blue:"bg-blue-50 text-blue-600 border-blue-200",
        green: "bg-green-50 text-green-600 border-green-200",
        orange: "bg-orange-50 text-orange-600 border-orange-200"
    };
    return(
        <div className={`group rounded-2xl border border-slate-200  p-6 shadow-sm transition-all
         duration-300 hover:-translate-y-2 hover:shadow-xl ${colors[color]|| colors.blue}`}>
                <p className=" text-sm text-slate-500 font-medium" >{title}</p>
            <h2 className="my-5 text-3xl font-bold text-slate-900">{value}</h2>
            <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>
    );
}

