import React from 'react';
import { cn } from '../../lib/utils';

type CardProps = React.HTMLAttributes<HTMLDivElement>;

const Card = ({ className = '', children, ...props }: CardProps) => {
  return (
    <div
      className={cn('bg-white rounded-xl border-2 border-neutral-200 shadow-soft', className)}
      {...props}
    >
      {children}
    </div>
  );
};

type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

const CardHeader = ({ className = '', children, ...props }: CardHeaderProps) => {
  return (
    <div
      className={cn('flex flex-col space-y-2 p-6', className)}
      {...props}
    >
      {children}
    </div>
  );
};

type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement>;

const CardTitle = ({ className = '', children, ...props }: CardTitleProps) => {
  return (
    <h3
      className={cn('text-xl font-bold leading-none tracking-tight', className)}
      {...props}
    >
      {children}
    </h3>
  );
};

type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

const CardDescription = ({ className = '', children, ...props }: CardDescriptionProps) => {
  return (
    <p
      className={cn('text-sm text-neutral-500', className)}
      {...props}
    >
      {children}
    </p>
  );
};

type CardContentProps = React.HTMLAttributes<HTMLDivElement>;

const CardContent = ({ className = '', children, ...props }: CardContentProps) => {
  return (
    <div
      className={cn('p-6 pt-0', className)}
      {...props}
    >
      {children}
    </div>
  );
};

type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;

const CardFooter = ({ className = '', children, ...props }: CardFooterProps) => {
  return (
    <div
      className={cn('flex items-center p-6 pt-0', className)}
      {...props}
    >
      {children}
    </div>
  );
};

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };