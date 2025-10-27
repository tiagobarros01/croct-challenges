import React, { useState, ReactNode, Children, isValidElement } from 'react';
import './Accordion.css';

interface AccordionProps {
    children: ReactNode;
}

interface AccordionItemProps{
    title: string;
    children: ReactNode;
    defaultExpanded?: boolean;
    id?: string;
    isExpanded?: boolean;
    onClick?: () => void; 
}

export const Accordion: React.FC<AccordionProps> = ({ children }) => {
  const defaultExpandedIndex = Children.toArray(children).findIndex(
    child => isValidElement(child) && (child.props as AccordionItemProps).defaultExpanded
  );

  const [openIndex, setOpenIndex] = useState<number>(defaultExpandedIndex);

  const handleItemClick = (index: number) => {
    setOpenIndex(prevIndex => (prevIndex === index ? -1 : index));
  };

  return (
    <div className="accordion">
      {Children.map(children, (child, index) => {
        if (isValidElement<AccordionItemProps>(child)) {
          return React.cloneElement(child, {
            isExpanded: index === openIndex,
            onClick: () => handleItemClick(index),
            id: `accordion-item-${index}`
          });
        }
        return child;
      })}
    </div>
  );
};