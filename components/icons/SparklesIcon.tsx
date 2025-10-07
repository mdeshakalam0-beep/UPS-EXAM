import React from 'react';

const TopperIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        {...props}
    >
        <path d="M12.75 3.75A.75.75 0 0012 3v.001A.75.75 0 0011.25 3.75h1.5zM12 21a.75.75 0 00.75-.75v-3a.75.75 0 00-1.5 0v3A.75.75 0 0012 21zM21 9a.75.75 0 00-.75-.75h-2.118a.75.75 0 000 1.5h1.368l-1.854 3.708a3.75 3.75 0 00-2.85 2.792H8.204a3.75 3.75 0 00-2.85-2.792L3.5 9.75h1.368a.75.75 0 000-1.5H2.75A.75.75 0 002 9v.001A.75.75 0 002.75 9.75l1.815 3.63a5.25 5.25 0 003.99 3.87H15.44a5.25 5.25 0 003.99-3.87l1.815-3.63A.75.75 0 0022 9.001V9z" />
    </svg>
);

export default TopperIcon;
