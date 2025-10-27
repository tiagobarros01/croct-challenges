import React, { ReactNode } from 'react';
import './Accordion.css';

export interface AccordionItemProps{
    title: string;
    children: ReactNode;
    defaultExpanded?: boolean;
    id?: string;
    isExpanded?: boolean;
    onClick?: () => void; 
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
    title,
    children,
    isExpanded,
    onClick,
    id

}) => {
    const contentId = `${id}-content`;
    const headerId = `${id}-header`;

    return (
    <div className={`accordion-item ${isExpanded ? 'expanded' : '' }`}>
        <button className="accordion-header" onClick={onClick} aria-expanded={isExpanded} aria-controls={contentId}
            id={headerId}>
            <span>{title}</span>
            <span className="accordion-icon" aria-hidden="true"></span>
        </button>
        <div id={contentId} role="region" aria-labelledby={headerId} className="accordion-content" hidden={!isExpanded}>
            <div className="accordion-content-inner">
                {children ? children : "Yes. It adheres to the WAI-ARIA design pattern."}
            </div>
        </div>
    </div>
    );
};