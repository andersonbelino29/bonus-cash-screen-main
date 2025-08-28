import {
  ArrowLeft,
  FileText,
  Plus,
  Search,
  Settings,
  User2,
} from "lucide-react";
import { useState } from "react";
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

interface CashbackAdminModuleProps {
  onBack: () => void;
}

type AdminView =
  | "main"
  | "relatorio"
  | "cadastro"
  | "cadastro-form"
  | "gerenciamento"
  | "configuracao";

const adminOptions = [
  {
    id: "relatorio",
    title: "Relatório",
    description: "Visualize relatórios detalhados de cashback",
    icon: FileText,
    color: "primary",
  },

  {
    id: "gerenciamento",
    title: "Gerenciamento",
    description: "Consulte extratos e saldos por CPF",
    icon: User2,
    color: "accent",
  },
  {
    id: "configuracao",
    title: "Configuração",
    description: "Configure parâmetros e regras do cashback",
    icon: Settings,
    color: "warning",
  },
];

export function CashbackAdminModule({ onBack }: CashbackAdminModuleProps) {
  const [view, setView] = useState<AdminView>("main");
  const [searchCpf, setSearchCpf] = useState("");
  const [customerData, setCustomerData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCpfSearch = () => {
    if (!searchCpf.trim()) return;
    setLoading(true);

    // Simulando busca de dados
    setTimeout(() => {
      setCustomerData({
        nome: "João Silva Santos",
        cpf: searchCpf,
        email: "joao.silva@email.com",
        telefone: "(11) 99999-9999",
        saldoAtual: 145.5,
        totalAcumulado: 1250.0,
        ultimaTransacao: "15/01/2024",
        extrato: [
          {
            id: 1,
            descricao: "Compra Online - Loja ABC",
            data: "15/01/2024",
            valor: 250.0,
            cashback: 12.5,
            status: "Processado",
          },
          {
            id: 2,
            descricao: "Compra Física - Shopping XYZ",
            data: "10/01/2024",
            valor: 180.0,
            cashback: 9.0,
            status: "Processado",
          },
          {
            id: 3,
            descricao: "Cashback Resgatado",
            data: "05/01/2024",
            valor: -50.0,
            status: "Concluído",
          },
        ],
      });
      setLoading(false);
    }, 1000);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const renderMainView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {adminOptions.map((option) => {
        const Icon = option.icon;
        return (
          <Card
            key={option.id}
            className="p-6 cursor-pointer hover:border-primary transition-colors"
            onClick={() => setView(option.id as AdminView)}
          >
            <div className="flex items-start space-x-4">
              <div
                className={`w-12 h-12 rounded-full bg-${option.color}/10 flex items-center justify-center flex-shrink-0`}
              >
                <Icon className={`w-6 h-6 text-${option.color}`} />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{option.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {option.description}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );

  const renderRelatorioView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Total Distribuído</p>
            <p className="text-2xl font-bold text-green-500">R$ 45.280,00</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Clientes Ativos</p>
            <p className="text-2xl font-bold text-blue-500">1.245</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Taxa Conversão</p>
            <p className="text-2xl font-bold text-amber-500">12,5%</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Campanhas Ativas</p>
            <p className="text-2xl font-bold text-purple-500">8</p>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-medium mb-4">Relatório Detalhado</h3>
        <p className="text-muted-foreground">
          Aqui você encontrará relatórios completos sobre o desempenho das
          campanhas de cashback, métricas de engajamento e análises de ROI.
        </p>
      </Card>
    </div>
  );

  const renderGerenciamentoView = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          Gerenciamento de Clientes
        </h3>

        <div className="flex gap-4">
          <div className="flex-1">
            <Label>CPF do Cliente</Label>
            <Input
              placeholder="07801384903"
              value={searchCpf}
              onChange={(e) => setSearchCpf(e.target.value)}
            />
          </div>
          <div className="flex items-end gap-2">
            <Button onClick={handleCpfSearch} disabled={loading}>
              <Search className="w-4 h-4 mr-2" />
              {loading ? "Buscando..." : "Buscar"}
            </Button>
            {customerData && (
              <Button variant="secondary">Inserir Crédito</Button>
            )}
          </div>
        </div>

        {customerData && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium">Dados do Cliente</h4>
                <div className="space-y-1">
                  <p>
                    <span className="font-medium">Nome:</span>{" "}
                    {customerData.nome}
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
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Resumo Cashback</h4>
                <div className="space-y-1">
                  <p>
                    <span className="font-medium">Saldo Atual:</span>{" "}
                    <span className="text-green-600">
                      {formatCurrency(customerData.saldoAtual)}
                    </span>
                  </p>
                  <p>
                    <span className="font-medium">Total Acumulado:</span>{" "}
                    <span className="text-blue-600">
                      {formatCurrency(customerData.totalAcumulado)}
                    </span>
                  </p>
                  <p>
                    <span className="font-medium">Última Transação:</span>{" "}
                    {customerData.ultimaTransacao}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-4">Extrato de Cashback</h4>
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
                          <p className="text-sm text-green-600">
                            +{formatCurrency(item.cashback)} cashback
                          </p>
                        )}
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                            item.status === "Processado"
                              ? "bg-green-100 text-green-600"
                              : "bg-blue-100 text-blue-600"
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

  const renderCadastroView = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          Cadastro de Campanha de Cashback
        </h2>
        <div className="space-y-4">
          <Button onClick={() => setView("cadastro-form")}>
            <Plus className="w-4 h-4 mr-2" />
            Nova Campanha de Cashback
          </Button>

          <div className="mt-8">
            <h3 className="font-medium mb-4">Campanhas Ativas</h3>
            <p className="text-center text-muted-foreground py-8">
              Lista de campanhas ativas será exibida aqui
            </p>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderCadastroForm = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Formulário de Campanha</h2>
        <p className="text-muted-foreground">
          Formulário de cadastro de campanha será implementado aqui
        </p>
      </Card>
    </div>
  );

  const renderConfiguracaoView = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-medium mb-6">
          Parâmetros Gerais do Cashback
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium">Configurações de Validade</h4>
            <div>
              <Label>Validade padrão do cashback (dias)</Label>
              <Input type="number" defaultValue="30" />
              <p className="text-sm text-muted-foreground mt-1">
                Tempo padrão para resgate do cashback
              </p>
            </div>
            <div>
              <Label>Período de bloqueio padrão (dias)</Label>
              <Input type="number" defaultValue="3" />
            </div>
            <div>
              <Label>Valor mínimo para resgate (R$)</Label>
              <Input type="number" defaultValue="10.00" />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium">Limites e Controles</h4>
            <div>
              <Label>Limite máximo por CPF por dia (R$)</Label>
              <Input type="number" defaultValue="50.00" />
            </div>
            <div>
              <Label>Limite máximo por CPF por mês (R$)</Label>
              <Input type="number" defaultValue="500.00" />
            </div>
            <div>
              <Label>Percentual máximo de cashback (%)</Label>
              <Input type="number" defaultValue="15.0" />
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <h4 className="font-medium">Configurações de Integração</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h5 className="font-medium">APIs e Webhooks</h5>
              <div>
                <Label>URL do Webhook para notificações</Label>
                <Input placeholder="https://exemplo.com/webhook" />
              </div>
              <div>
                <Label>Chave de API externa</Label>
                <Input type="password" />
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="font-medium">Configurações de Email</h5>
              <div>
                <Label>Template de email de cashback recebido</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="padrao">Template Padrão</SelectItem>
                    <SelectItem value="personalizado">
                      Template Personalizado
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Remetente dos emails</Label>
                <Input defaultValue="cashback@rockcrm.com.br" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline">Cancelar</Button>
          <Button>Salvar Configurações</Button>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        {view === "main" ? (
          <>
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold">Cashback</h1>
          </>
        ) : (
          <>
            <Button variant="ghost" size="icon" onClick={() => setView("main")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold">
              {adminOptions.find((opt) => opt.id === view)?.title}
            </h1>
          </>
        )}
      </div>

      {view === "main" && renderMainView()}
      {view === "relatorio" && renderRelatorioView()}
      {view === "cadastro" && renderCadastroView()}
      {view === "cadastro-form" && renderCadastroForm()}
      {view === "gerenciamento" && renderGerenciamentoView()}
      {view === "configuracao" && renderConfiguracaoView()}
    </div>
  );
}
