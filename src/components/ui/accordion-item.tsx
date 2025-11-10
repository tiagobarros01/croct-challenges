import {useEffect, useId} from "react"
import {ChevronUp, ChevronDown} from "lucide-react"
import {useAccordion} from "./accordion"

interface AccordionItemProps {
    title: string;
    defaultExpanded?: boolean;
    children: React.ReactNode;
}

export function AccordionItem({
    title,
    defaultExpanded = false,
    children,
}: AccordionItemProps) {

    const { accordionItemId, toggleAccordion } = useAccordion()
    const uniqueId = useId()

    useEffect(() => {
        if (defaultExpanded) {
            toggleAccordion(uniqueId)
        }
    }, [])

    const isExpanded = accordionItemId === uniqueId

    return (


        <div className='w-full text-left border-b border-1 border-[#DBD8E0]'>
            <button
                className="flex justify-between gap-2  items-center bg-[#FFFFFF] h-[45px]  text-left text-[#6550B9] w-full px-[20px] hover:bg-[#FAF9FB] cursor-pointer"
                onClick={() => toggleAccordion(uniqueId)}>
                <span>{title}</span>
                {isExpanded ? <ChevronUp /> : <ChevronDown />}
            </button>
            {isExpanded && (
                <div className="block bg-[#FAF9FB] text-[#65636D] py-[15px] px-[20px]">
                    {children}
                </div>
            )}
        </div>
    )
}