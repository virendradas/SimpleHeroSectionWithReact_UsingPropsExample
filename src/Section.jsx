import LeftContant from "./LeftContant"
import RightContant from "./RightContant"

export default function Section(props)
{
    return(
        <div className="flex gap-15 h-[90vh] p-10">
            <LeftContant />
            <RightContant rightC={props.rightC} />
        </div>
    )
}