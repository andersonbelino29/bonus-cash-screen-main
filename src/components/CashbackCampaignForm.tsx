import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";

interface CashbackCampaignFormProps {
  onBack: () => void;
  onSave: () => void;
}

export function CashbackCampaignForm({
  onBack,
  onSave,
}: CashbackCampaignFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">Recomendação</h1>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Configurar Cashback</h2>
            <p className="text-muted-foreground">
              Configure as regras do cashback para esta campanha
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">
                Descrição do Cashback
              </label>
              <Textarea
                className="mt-2"
                rows={4}
                placeholder="Descreva as regras do cashback..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onBack}>
              Voltar
            </Button>
            <Button onClick={onSave}>Salvar</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
