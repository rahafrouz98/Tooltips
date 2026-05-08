import TooltipIcon from "./TooltipIcon";
import {useEffect, useState} from "react"
export default function Tooltip({ children, ...props }, ref) {
const [on, setOn] = useState(true)
   const className = `tooltip ${props.theme}`
    
   function handleLinkClick(){
    if(props.openMessage) props.openMessage("read more")
   }
   
    useEffect(() =>setOn(props.visible), [props.visible])

    return (on &&(
        <div className={className} role = "tooltip" style={{top: props.y, left: props.x}}>
            <button className="icon-btn" onClick={handleLinkClick}>
                <TooltipIcon theme={props.theme} />
            </button>
            <div className = "tooltip-content" role = "tooltip-content">
                {children}
            </div>
            <button className="tooltip-close-btn" onClick={() => setOn(false)}>X</button>
        </div>)
    )
}
