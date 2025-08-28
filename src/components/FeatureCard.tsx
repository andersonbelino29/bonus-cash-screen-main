import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: 'primary' | 'success' | 'warning' | 'accent';
}

const colorVariants = {
  primary: 'text-primary',
  success: 'text-success',
  warning: 'text-warning',
  accent: 'text-accent',
};

export function FeatureCard({ title, description, icon: Icon, color }: FeatureCardProps) {
  return (
    <Card className="p-6 bg-gradient-card border-0 shadow-card hover:shadow-hover transition-all duration-300 cursor-pointer group">
      <div className="flex items-start gap-4">
        <div className={cn(
          "p-3 rounded-xl bg-gradient-to-br from-white to-muted group-hover:scale-110 transition-transform duration-300",
          colorVariants[color]
        )}>
          <Icon size={24} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}