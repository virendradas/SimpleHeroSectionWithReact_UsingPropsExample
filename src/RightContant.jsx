export default function RightContant(props) {

    return (
        <div id="rightC" className="flex gap-5 w-[60%] overflow-x-scroll flex-nowrap">

            {props.rightC.map((e, index) => (
                <div key={index} className="flex-shrink-0 w-[300px] rounded-2xl h-full relative">
                    
                    <img className="w-full h-full rounded-2xl" src={e.img} alt="" />

                    <div className="absolute bottom-5 flex flex-col items-start gap-5 p-5">
                        <p className="text-white text-xl">
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et repellendus enim libero veniam accusamus assumenda.
                        </p>

                        <button className="px-5 py-2 bg-blue-500 rounded-2xl text-white cursor-pointer">
                            {e.tag}
                        </button>
                    </div>

                </div>
            ))}

        </div>
    )
}