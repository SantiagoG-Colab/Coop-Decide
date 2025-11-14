
import React from 'react';

// Higher-order function to create a Material Symbols icon component
const createIcon = (iconName: string) => (props: React.HTMLAttributes<HTMLSpanElement>) => {
    const { className, ...rest } = props;
    return (
        <span className={`material-symbols-outlined ${className || ''}`} {...rest}>
            {iconName}
        </span>
    );
};

export const SparklesIcon = createIcon('auto_awesome');
export const ArrowRightIcon = createIcon('arrow_forward');
export const PlusIcon = createIcon('add');
export const ResultsIcon = createIcon('bar_chart');
export const ArrowPathIcon = createIcon('sync');
export const CheckCircleIcon = createIcon('check_circle');
export const Bars3Icon = createIcon('drag_indicator');
export const TrashIcon = createIcon('delete');
export const PencilIcon = createIcon('edit');
export const LightBulbIcon = createIcon('lightbulb');
export const ShareIcon = createIcon('share');
export const PrintIcon = createIcon('print');


export const CoLabLogo = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img src="https://colab.coop/wp-content/uploads/2024/12/wordmark.svg" alt="CoLab Logo" {...props} />
);

export const CoLabLogomark = (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img src="https://www.colab.coop/wp-content/uploads/2025/06/CoLab-Cooperative-Logomark.png" alt="CoLab Logomark" {...props} />
);


export const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.012,35.245,44,30.028,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
    </svg>
);