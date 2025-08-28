import React from 'react';
import { 
  Home, 
  Users, 
  Gift, 
  Target, 
  BarChart3, 
  FileText, 
  Settings, 
  HelpCircle,
  Percent
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'segmentacao', label: 'Segmentação', icon: Users },
  { id: 'recomendacao', label: 'Recomendação', icon: Gift },
  { id: 'ativacao', label: 'Ativação', icon: Target },
  { id: 'cashback', label: 'Cashback', icon: Percent },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'tarifacao', label: 'Tarifação', icon: BarChart3 },
  { id: 'configuracoes', label: 'Configurações', icon: Settings },
  { id: 'portal', label: 'Portal de Suporte', icon: HelpCircle },
];

export function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  return (
    <div className="w-60 bg-secondary min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">ROCK</h1>
            <p className="text-xs text-muted-foreground">ENCANTECH</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-hover" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}