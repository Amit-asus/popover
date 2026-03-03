import { createContext, useContext, useRef, useState } from "react";
import "./Popover.css"
import { createPortal } from 'react-dom';

const PopoverContext = createContext(null)
function Popover({ children }) {
    const [isOpen, setIsOpen] = useState(false);

    const conentRef = useRef(null);
    const buttonRef = useRef(null);


    function togglePopover() {
        const newValue = !isOpen;
        setIsOpen(newValue);

        if (newValue && conentRef.current) {
            const { top, left } = conentRef.current.getBoundingClientRect();

            conentRef.current.style.top = `${top}px`;
            conentRef.current.style.left = `${left}px`;
        }
    }


    return (
        <PopoverContext.Provider value={{ isOpen, togglePopover, conentRef, buttonRef }}>
            <div className="popover">
                {children}
            </div>
        </PopoverContext.Provider>
    );
}



function Action({ label, node, children }) {
    const { togglePopover, buttonRef } = useContext(PopoverContext);
    if (node) {
        return <button onClick={togglePopover}>{node}</button>;
    }

    if (children) {
        return <button onClick={togglePopover}>{children}</button>;
    }
    return <button onClick={togglePopover}>{label}</button>
}


function Content({ children }) {
    const { isOpen, conentRef } = useContext(PopoverContext);

    const className = isOpen ? "content" : "content hidden";

    return (<div>
        {createPortal(
            <div className={className} ref={conentRef}>{children}</div>,
            document.body
        )}
    </div>)
}

Popover.Action = Action;
Popover.Content = Content;
export default Popover;