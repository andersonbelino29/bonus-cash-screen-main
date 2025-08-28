import { ArrowLeft, Gift, Monitor, Percent, Plus } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";

interface RecommendationModuleProps {
  onBack: () => void;
}

type CampaignType = "cashback" | "price2" | "tabloide";
type CampaignView = "list" | "select-type" | "create" | "create-cashback";

interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  description: string;
  startDate: string;
  endDate: string;
}

const campaignTypes = [
  {
    id: "price2",
    title: "Desconto Exclusivo",
    description:
      "Recomende produtos com descontos exclusivos para seus clientes",
    icon: Gift,
    color: "success",
  },
  {
    id: "tabloide",
    title: "Tabloide Digital",
    description: "Crie uma vitrine digital para seus clientes com aplicativo",
    icon: Monitor,
    color: "primary",
  },
  {
    id: "cashback",
    title: "Cashback",
    description:
      "Dê dinheiro de volta para seus clientes ao realizarem compras na sua loja",
    icon: Percent,
    color: "accent",
  },
];

export function RecommendationModule({ onBack }: RecommendationModuleProps) {
  const [view, setView] = useState<CampaignView>("list");
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [campaignForm, setCampaignForm] = useState({
    nome: "",
    descricao: "",
    dataInicio: "",
    dataFim: "",
    publico: "",
    lojas: [],
    valorTotal: "",
    valorPorCpf: "",
    valorCpfDiario: "",
    validadeCashback: "1",
    quantidadeBloqueio: "1",
  });

  const handleSelectType = (type: CampaignType) => {
    if (type === "cashback") {
      setView("create-cashback");
    } else {
      // Implementar outros tipos de campanha
      setView("create");
    }
  };

  const renderCashbackForm = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <Tabs defaultValue="informacoes">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="informacoes">Informações</TabsTrigger>
            <TabsTrigger value="regras">Regras de Emissão</TabsTrigger>
          </TabsList>

          <TabsContent value="informacoes" className="space-y-6">
            {/* Dados Básicos */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Dados Básicos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>
                    Nome da Campanha <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    placeholder="Campanha limite reais e unidades"
                    value={campaignForm.nome}
                    onChange={(e) =>
                      setCampaignForm({ ...campaignForm, nome: e.target.value })
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Este nome não aparecerá para o Cliente. Limite 32/50
                    caracteres
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Data Início</Label>
                    <Input
                      type="date"
                      value={campaignForm.dataInicio}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          dataInicio: e.target.value,
                        })
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      Início da campanha{" "}
                      <span className="text-destructive">*</span>
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Data Final</Label>
                    <Input
                      type="date"
                      value={campaignForm.dataFim}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          dataFim: e.target.value,
                        })
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      Fim da campanha{" "}
                      <span className="text-destructive">*</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <Label>
                  Descrição da Campanha{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  placeholder="Campanha limite reais e unidades"
                  className="min-h-24"
                  value={campaignForm.descricao}
                  onChange={(e) =>
                    setCampaignForm({
                      ...campaignForm,
                      descricao: e.target.value,
                    })
                  }
                />
                <p className="text-xs text-muted-foreground">
                  Esta descrição aparecerá para o cliente. Limite 32/850
                  caracteres
                </p>
              </div>
            </div>

            {/* Público e Lojas */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Público e Lojas da Campanha{" "}
                <span className="text-destructive">*</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <Label>
                    Escolha o público{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={campaignForm.publico}
                    onValueChange={(value) =>
                      setCampaignForm({ ...campaignForm, publico: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o público" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos os Clientes</SelectItem>
                      <SelectItem value="novos">Novos Clientes</SelectItem>
                      <SelectItem value="fidelizados">
                        Clientes Fidelizados
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Selecione um Filtro</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="POR LOJA" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loja">Por Loja</SelectItem>
                      <SelectItem value="regiao">Por Região</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Selecione as Lojas Participantes</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione as lojas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loja1">Loja Centro</SelectItem>
                      <SelectItem value="loja2">Loja Shopping</SelectItem>
                      <SelectItem value="loja3">Loja Online</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Investimento */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Investimento <span className="text-destructive">*</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Valor Total</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                      R$
                    </span>
                    <Input
                      className="pl-8"
                      placeholder="5,00"
                      value={campaignForm.valorTotal}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          valorTotal: e.target.value,
                        })
                      }
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Valor máx. na Campanha
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Valor por CPF na Campanha</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                      R$
                    </span>
                    <Input
                      className="pl-8"
                      placeholder="4,00"
                      value={campaignForm.valorPorCpf}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          valorPorCpf: e.target.value,
                        })
                      }
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Valor máx. por CPF na Campanha{" "}
                    <span className="text-destructive">*</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Valor por CPF diário</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                      R$
                    </span>
                    <Input
                      className="pl-8"
                      placeholder="3,00"
                      value={campaignForm.valorCpfDiario}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          valorCpfDiario: e.target.value,
                        })
                      }
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Valor máx. por CPF no dia
                  </p>
                </div>
              </div>
            </div>

            {/* Validade */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Validade <span className="text-destructive">*</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Validade Cashback (em dias)</Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      value={campaignForm.validadeCashback}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          validadeCashback: e.target.value,
                        })
                      }
                    />
                    <span className="text-muted-foreground">Dias</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>
                    Quantidade de dias que o crédito ficará bloqueado{" "}
                    <span className="text-destructive">*</span>
                  </Label>
                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      value={campaignForm.quantidadeBloqueio}
                      onChange={(e) =>
                        setCampaignForm({
                          ...campaignForm,
                          quantidadeBloqueio: e.target.value,
                        })
                      }
                    />
                    <span className="text-muted-foreground">Dias</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <Button variant="outline" onClick={() => setView("select-type")}>
                Voltar
              </Button>
              <Button>Próximo</Button>
            </div>
          </TabsContent>

          <TabsContent value="regras" className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Regras Cadastradas</h3>
                <Button>
                  <Plus className="mr-2" size={16} />
                  Nova Regra
                </Button>
              </div>

              <div className="space-y-4">
                {/* Exemplo de regra */}
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                        <Gift className="text-purple-600" size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Regra de Cashback</span>
                          <Badge variant="secondary">Padrão</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          5% de cashback em todas as compras
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );

  const renderCampaignTypeSelection = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">
          Selecione o tipo de campanha
        </h2>
        <p className="text-muted-foreground">
          Escolha o tipo de campanha que deseja criar
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {campaignTypes.map((type) => (
          <Card
            key={type.id}
            className="p-6 cursor-pointer hover:border-primary transition-colors"
            onClick={() => handleSelectType(type.id as CampaignType)}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div
                className={`w-12 h-12 rounded-full bg-${type.color}/10 flex items-center justify-center`}
              >
                <type.icon className={`w-6 h-6 text-${type.color}`} />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{type.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {type.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex justify-end mt-6">
        <Button variant="outline" onClick={() => setView("list")}>
          Voltar
        </Button>
      </div>
    </div>
  );

  const renderCampaignList = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Campanhas</h2>
        <Button onClick={() => setView("select-type")}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Campanha
        </Button>
      </div>

      {campaigns.length === 0 ? (
        <Card className="p-6 text-center text-muted-foreground">
          Nenhuma campanha cadastrada. Clique em "Nova Campanha" para começar.
        </Card>
      ) : (
        <div className="grid gap-4">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{campaign.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {campaign.description}
                  </p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {campaignTypes.find((t) => t.id === campaign.type)?.title}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {campaign.startDate} - {campaign.endDate}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">Recomendação</h1>
      </div>

      {view === "list" && renderCampaignList()}
      {view === "select-type" && renderCampaignTypeSelection()}
      {view === "create-cashback" && renderCashbackForm()}
    </div>
  );
}
