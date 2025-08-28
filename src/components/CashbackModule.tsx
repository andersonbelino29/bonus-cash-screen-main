import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Calendar,
  Cog,
  DollarSign,
  FileText,
  Gift,
  Package,
  Plus,
  Search,
  Ticket,
  TrendingUp,
  User,
  Users2,
} from "lucide-react";
import { useState } from "react";

interface CashbackModuleProps {
  onBack: () => void;
}

type CashbackView =
  | "menu"
  | "relatorio"
  | "cadastro"
  | "gerenciamento"
  | "configuracao";

const menuItems = [
  {
    id: "relatorio",
    title: "Relatório",
    description: "Visualize relatórios detalhados de cashback",
    icon: FileText,
    color: "primary",
  },
  {
    id: "cadastro",
    title: "Cadastro de Campanha",
    description: "Crie e configure novas campanhas de cashback",
    icon: Plus,
    color: "success",
  },
  {
    id: "gerenciamento",
    title: "Gerenciamento",
    description: "Consulte extratos e saldos por CPF",
    icon: Users2,
    color: "accent",
  },
  {
    id: "configuracao",
    title: "Configuração",
    description: "Configure parâmetros e regras do cashback",
    icon: Cog,
    color: "warning",
  },
];

export function CashbackModule({ onBack }: CashbackModuleProps) {
  const [currentView, setCurrentView] = useState<CashbackView>("menu");
  const [searchCpf, setSearchCpf] = useState("");
  const [customerData, setCustomerData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showNewRuleModal, setShowNewRuleModal] = useState(false);
  const [showCreditModal, setShowCreditModal] = useState(false);
  const [creditForm, setCreditForm] = useState({
    valor: "",
    validade: "30",
    descricao: "",
  });
  const [selectedRuleType, setSelectedRuleType] = useState<string>("");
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

  const handleCpfSearch = async () => {
    if (!searchCpf.trim()) return;

    setLoading(true);

    // Simular busca por CPF
    setTimeout(() => {
      setCustomerData({
        cpf: searchCpf,
        nome: "João Silva Santos",
        email: "joao.silva@email.com",
        telefone: "(11) 99999-9999",
        saldo: 145.5,
        cashbackTotal: 1250.0,
        ultimaTransacao: "15/01/2024",
        extrato: [
          {
            id: 1,
            data: "15/01/2024",
            descricao: "Compra Online - Loja ABC",
            valor: 250.0,
            cashback: 12.5,
            status: "Processado",
          },
          {
            id: 2,
            data: "10/01/2024",
            descricao: "Compra Física - Shopping XYZ",
            valor: 180.0,
            cashback: 9.0,
            status: "Processado",
          },
          {
            id: 3,
            data: "05/01/2024",
            descricao: "Cashback Resgatado",
            valor: -50.0,
            cashback: 0,
            status: "Concluído",
          },
        ],
      });
      setLoading(false);
    }, 1500);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const renderMenu = () => (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.id}
              className="p-6 cursor-pointer hover:shadow-hover transition-all duration-300 group"
              onClick={() => setCurrentView(item.id as CashbackView)}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl bg-gradient-to-br from-${item.color}/10 to-${item.color}/5 text-${item.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderRelatorio = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <DollarSign className="text-success" size={20} />
            <div>
              <p className="text-sm text-muted-foreground">Total Distribuído</p>
              <p className="text-xl font-bold text-success">R$ 45.280,00</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <User className="text-primary" size={20} />
            <div>
              <p className="text-sm text-muted-foreground">Clientes Ativos</p>
              <p className="text-xl font-bold text-primary">1.245</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-warning" size={20} />
            <div>
              <p className="text-sm text-muted-foreground">Taxa Conversão</p>
              <p className="text-xl font-bold text-warning">12,5%</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <Calendar className="text-accent" size={20} />
            <div>
              <p className="text-sm text-muted-foreground">Campanhas Ativas</p>
              <p className="text-xl font-bold text-accent">8</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Relatório Detalhado</h3>
        <p className="text-muted-foreground">
          Aqui você encontrará relatórios completos sobre o desempenho das
          campanhas de cashback, métricas de engajamento e análises de ROI.
        </p>
      </Card>
    </div>
  );

  const handleInsertCredit = () => {
    if (!creditForm.valor || !creditForm.validade) return;

    const valor = parseFloat(creditForm.valor);
    if (isNaN(valor) || valor <= 0) return;

    // Simular inserção de crédito
    const newTransaction = {
      id: customerData.extrato.length + 1,
      data: new Date().toLocaleDateString("pt-BR"),
      descricao: creditForm.descricao || "Crédito Inserido Manualmente",
      valor: valor,
      cashback: 0,
      status: "Processado",
    };

    setCustomerData({
      ...customerData,
      saldo: customerData.saldo + valor,
      cashbackTotal: customerData.cashbackTotal + valor,
      extrato: [newTransaction, ...customerData.extrato],
    });

    setShowCreditModal(false);
    setCreditForm({ valor: "", validade: "30", descricao: "" });
  };

  const renderCreditModal = () => {
    if (!showCreditModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="w-full max-w-md p-6 m-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Inserir Crédito</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCreditModal(false)}
            >
              ×
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Valor do Crédito</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                  R$
                </span>
                <Input
                  className="pl-8"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0,00"
                  value={creditForm.valor}
                  onChange={(e) =>
                    setCreditForm({ ...creditForm, valor: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Validade (dias)</Label>
              <Input
                type="number"
                min="1"
                value={creditForm.validade}
                onChange={(e) =>
                  setCreditForm({ ...creditForm, validade: e.target.value })
                }
              />
              <p className="text-xs text-muted-foreground">
                Dias até o crédito expirar
              </p>
            </div>

            <div className="space-y-2">
              <Label>Descrição (opcional)</Label>
              <Input
                placeholder="Motivo do crédito"
                value={creditForm.descricao}
                onChange={(e) =>
                  setCreditForm({ ...creditForm, descricao: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <Button variant="outline" onClick={() => setShowCreditModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleInsertCredit}>Confirmar</Button>
          </div>
        </Card>
      </div>
    );
  };

  const renderNewRuleModal = () => {
    if (!showNewRuleModal) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="w-full max-w-md p-6 m-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Nova Regra</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowNewRuleModal(false)}
            >
              ×
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            Sua campanha pode gerar cashback através de produtos, pack virtual
            (campanha combinada com 2 produtos), tickets (campanha com valor que
            o cliente precisa gastar para ativar o cashback) ou crédito no CPF.
            Selecione abaixo a opção desejada ou, se desejar fazer upload de
            produtos, utilize o botão Importar Regra.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <Card
              className={`p-4 cursor-pointer transition-all ${
                selectedRuleType === "produto" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedRuleType("produto")}
            >
              <div className="text-center">
                <Package className="mx-auto mb-2 text-primary" size={24} />
                <h4 className="font-medium text-sm">Produto</h4>
                <p className="text-xs text-muted-foreground">
                  Cashback em Produtos
                </p>
              </div>
            </Card>

            <Card
              className={`p-4 cursor-pointer transition-all ${
                selectedRuleType === "pack" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedRuleType("pack")}
            >
              <div className="text-center">
                <Gift className="mx-auto mb-2 text-success" size={24} />
                <h4 className="font-medium text-sm">Pack Virtual</h4>
                <p className="text-xs text-muted-foreground">
                  Cashback em Produtos
                </p>
              </div>
            </Card>

            <Card
              className={`p-4 cursor-pointer transition-all ${
                selectedRuleType === "ticket" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedRuleType("ticket")}
            >
              <div className="text-center">
                <Ticket className="mx-auto mb-2 text-accent" size={24} />
                <h4 className="font-medium text-sm">Ticket</h4>
                <p className="text-xs text-muted-foreground">
                  Cashback em Ticket
                </p>
              </div>
            </Card>
          </div>

          <Button
            className="w-full"
            disabled={!selectedRuleType}
            onClick={() => {
              setShowNewRuleModal(false);
              setSelectedRuleType("");
            }}
          >
            Avançar
          </Button>
        </Card>
      </div>
    );
  };

  const renderCadastro = () => (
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
                    Este nome não aparecerá para o Cliente. Limite 32 / 50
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
                  Esta descrição aparecerá para o cliente. Limite 32 / 850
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
              <Button variant="outline">Cancelar</Button>
              <Button>Salvar Campanha</Button>
            </div>
          </TabsContent>

          <TabsContent value="regras" className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Regras Cadastradas</h3>
                <Button onClick={() => setShowNewRuleModal(true)}>
                  <Plus className="mr-2" size={16} />
                  Nova Regra
                </Button>
              </div>

              <div className="space-y-4">
                {/* Regra 1 */}
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center">
                        <Package className="text-purple-600" size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">unidade</span>
                          <Badge variant="secondary">1 variações</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Até 2 unidades por CPF
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">Compre 1 produto</p>
                      <p className="text-sm text-muted-foreground">
                        1 % de volta
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Regra 2 */}
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                        <Package className="text-orange-600" size={16} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Frango real</span>
                          <Badge variant="secondary">1 variações</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Até R$ 5,00 por CPF
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">Compre 1 produto</p>
                      <p className="text-sm text-muted-foreground">
                        1 % de volta
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {renderNewRuleModal()}
    </div>
  );

  const renderGerenciamento = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Consultar Cliente por CPF
        </h3>

        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <Label>CPF do Cliente</Label>
            <Input
              placeholder="000.000.000-00"
              value={searchCpf}
              onChange={(e) => setSearchCpf(e.target.value)}
            />
          </div>
          <Button onClick={handleCpfSearch} disabled={loading} className="mt-6">
            <Search className="mr-2" size={16} />
            {loading ? "Buscando..." : "Buscar"}
          </Button>
          {customerData && (
            <Button
              onClick={() => setShowCreditModal(true)}
              variant="secondary"
              className="mt-6"
            >
              <DollarSign className="mr-2" size={16} />
              Inserir Crédito
            </Button>
          )}
        </div>

        {customerData && (
          <div className="space-y-6">
            {/* Dados do Cliente */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Dados do Cliente
                </h4>
                <p>
                  <span className="font-medium">Nome:</span> {customerData.nome}
                </p>
                <p>
                  <span className="font-medium">CPF:</span> {customerData.cpf}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {customerData.email}
                </p>
                <p>
                  <span className="font-medium">Telefone:</span>{" "}
                  {customerData.telefone}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">
                  Resumo Cashback
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Saldo Atual:</span>
                    <span className="font-bold text-success">
                      {formatCurrency(customerData.saldo)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Acumulado:</span>
                    <span className="font-bold text-primary">
                      {formatCurrency(customerData.cashbackTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Última Transação:</span>
                    <span>{customerData.ultimaTransacao}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Extrato */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                Extrato de Cashback
              </h4>
              <div className="space-y-3">
                {customerData.extrato.map((item: any) => (
                  <Card key={item.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{item.descricao}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.data}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">
                          {formatCurrency(item.valor)}
                        </p>
                        {item.cashback > 0 && (
                          <p className="text-sm text-success">
                            +{formatCurrency(item.cashback)} cashback
                          </p>
                        )}
                        <span
                          className={`inline-block px-2 py-1 rounded-full text-xs ${
                            item.status === "Processado"
                              ? "bg-success/20 text-success"
                              : item.status === "Concluído"
                              ? "bg-primary/20 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );

  const renderConfiguracao = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Parâmetros Gerais do Cashback
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">
              Configurações de Validade
            </h4>

            <div className="space-y-2">
              <Label>Validade padrão do cashback (dias)</Label>
              <Input type="number" defaultValue="30" />
              <p className="text-xs text-muted-foreground">
                Tempo padrão para resgate do cashback
              </p>
            </div>

            <div className="space-y-2">
              <Label>Período de bloqueio padrão (dias)</Label>
              <Input type="number" defaultValue="3" />
              <p className="text-xs text-muted-foreground">
                Dias de carência antes da liberação
              </p>
            </div>

            <div className="space-y-2">
              <Label>Valor mínimo para resgate (R$)</Label>
              <Input type="number" step="0.01" defaultValue="10.00" />
              <p className="text-xs text-muted-foreground">
                Valor mínimo acumulado para saque
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Limites e Controles</h4>

            <div className="space-y-2">
              <Label>Limite máximo por CPF por dia (R$)</Label>
              <Input type="number" step="0.01" defaultValue="50.00" />
              <p className="text-xs text-muted-foreground">
                Valor máximo de cashback por cliente/dia
              </p>
            </div>

            <div className="space-y-2">
              <Label>Limite máximo por CPF por mês (R$)</Label>
              <Input type="number" step="0.01" defaultValue="500.00" />
              <p className="text-xs text-muted-foreground">
                Valor máximo de cashback por cliente/mês
              </p>
            </div>

            <div className="space-y-2">
              <Label>Percentual máximo de cashback (%)</Label>
              <Input type="number" step="0.1" defaultValue="15.0" />
              <p className="text-xs text-muted-foreground">
                Percentual máximo permitido nas campanhas
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Configurações de Integração
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">APIs e Webhooks</h4>

            <div className="space-y-2">
              <Label>URL do Webhook para notificações</Label>
              <Input placeholder="https://exemplo.com/webhook" />
              <p className="text-xs text-muted-foreground">
                Endpoint para receber notificações de cashback
              </p>
            </div>

            <div className="space-y-2">
              <Label>Chave de API externa</Label>
              <Input type="password" placeholder="••••••••••••" />
              <p className="text-xs text-muted-foreground">
                Chave para integração com sistema de pagamentos
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">
              Configurações de Email
            </h4>

            <div className="space-y-2">
              <Label>Template de email de cashback recebido</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="template1">Template Padrão</SelectItem>
                  <SelectItem value="template2">
                    Template Promocional
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Remetente dos emails</Label>
              <Input defaultValue="cashback@rockcrm.com.br" />
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <Button variant="outline">Cancelar</Button>
          <Button>Salvar Configurações</Button>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case "relatorio":
        return renderRelatorio();
      case "cadastro":
        return renderCadastro();
      case "gerenciamento":
        return renderGerenciamento();
      case "configuracao":
        return renderConfiguracao();
      default:
        return renderMenu();
    }
  };

  const getTitle = () => {
    switch (currentView) {
      case "relatorio":
        return "Relatório de Cashback";
      case "cadastro":
        return "Cadastro de Campanha";
      case "gerenciamento":
        return "Gerenciamento de Clientes";
      case "configuracao":
        return "Configuração de Parâmetros";
      default:
        return "Cashback";
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          onClick={
            currentView === "menu" ? onBack : () => setCurrentView("menu")
          }
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2" size={16} />
          Voltar
        </Button>
        <h1 className="text-2xl font-bold text-foreground">{getTitle()}</h1>
      </div>

      {renderContent()}
      {renderCreditModal()}
    </div>
  );
}
