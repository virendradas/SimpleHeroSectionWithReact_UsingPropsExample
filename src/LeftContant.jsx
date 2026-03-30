import { ArrowUpRight } from "lucide-react"

export default function LeftContant() {
    return (
        <div className="w-[30%] h-full p-5 flex flex-col justify-between">
            <div className="flex flex-col gap-3">
                <h1 className="text-6xl font-bold">Propective</h1>
                <h1 className="text-6xl font-bold">customer</h1>
                <h1 className="text-6xl font-bold">segmentation</h1>

                <p className="font-bold text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates quae minima et. Dolores, inventore distinctio!</p>
            </div>

            <h1><ArrowUpRight size={90} /></h1>
        </div>
    )
}