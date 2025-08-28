import { BarChart3, FileText, Gift, Target, Users } from "lucide-react";
import { useState } from "react";
import { CashbackAdminModule } from "./CashbackAdminModule";
import { CashbackModule } from "./CashbackModule";
import { FeatureCard } from "./FeatureCard";
import { RecommendationModule } from "./RecommendationModule";
import { Sidebar } from "./Sidebar";

const features = [
  {
    id: "segmentacao",
    title: "Segmentação",
    description:
      "Aqui você pode segmentar seus clientes em listas e clusters com base em padrões de consumo compartilhados entre eles.",
    icon: Users,
    color: "primary" as const,
  },
  {
    id: "recomendacao",
    title: "Recomendação",
    description:
      "Aqui você faz recomendação de produtos com descontos exclusivos para seus clientes.",
    icon: Gift,
    color: "success" as const,
  },
  {
    id: "ativacao",
    title: "Ativação",
    description:
      "Aqui você visualiza qual o melhor canal de comunicação para acionar os seus clientes com eficiência, dispare seus conteúdos e mensure seus resultados em tempo real.",
    icon: Target,
    color: "warning" as const,
  },

  {
    id: "analytics",
    title: "Analytics",
    description:
      "Aqui você acompanha a evolução do comportamento de consumo do seu shopper, analisa o desempenho das suas estratégias e identifica as melhores oportunidades de aumento de faturamento.",
    icon: BarChart3,
    color: "primary" as const,
  },
  {
    id: "reports",
    title: "Reports",
    description:
      "Aqui você pode criar relatórios inteligentes para mensurar a performance das suas ativações e gerar insights para fortalecer as suas estratégias de negócio.",
    icon: FileText,
    color: "success" as const,
  },
];

export function Dashboard() {
  const [activeItem, setActiveItem] = useState("home");

  const handleItemClick = (item: string) => {
    setActiveItem(item);
  };

  const handleBackToHome = () => {
    setActiveItem("home");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeItem={activeItem} onItemClick={handleItemClick} />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {activeItem === "home"
                  ? "Home"
                  : activeItem === "cashback"
                  ? "Cashback"
                  : activeItem.charAt(0).toUpperCase() + activeItem.slice(1)}
              </h1>
              <p className="text-muted-foreground mt-1">
                {activeItem === "home"
                  ? "Painel de controle do Rock CRM"
                  : activeItem === "cashback"
                  ? "Módulo de gerenciamento de cashback"
                  : `Módulo de ${activeItem}`}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Olá, seja bem-vindo Anderson Belino Grandi!
              </span>
              <div className="w-8 h-8 bg-gradient-primary rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          <div className="max-w-7xl mx-auto">
            {activeItem === "home" ? (
              <>
                {/* Welcome Section */}
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Desejamos as boas vindas ao Rock CRM
                  </h2>
                  <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Gerencie seus clientes, campanhas e resultados em uma
                    plataforma completa
                  </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {features.map((feature) => (
                    <div
                      key={feature.id}
                      onClick={() => setActiveItem(feature.id)}
                    >
                      <FeatureCard
                        title={feature.title}
                        description={feature.description}
                        icon={feature.icon}
                        color={feature.color}
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : activeItem === "cashback" ? (
              <CashbackModule onBack={handleBackToHome} />
            ) : activeItem === "cashback-admin" ? (
              <CashbackAdminModule onBack={handleBackToHome} />
            ) : activeItem === "recomendacao" ? (
              <RecommendationModule onBack={handleBackToHome} />
            ) : (
              <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Módulo em Desenvolvimento
                </h2>
                <p className="text-muted-foreground">
                  Esta funcionalidade estará disponível em breve.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
