import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Checkbox } from "../components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Button } from "../components/ui/button";
import { AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { pt } from "date-fns/locale";

// Feriados nacionais portugueses (dia-mês)
const FERIADOS_PORTUGAL = [
  "01-01", "18-04", "20-04", "25-04", "01-05", "10-06",
  "19-06", "15-08", "05-10", "01-11", "01-12", "08-12", "25-12",
];

const ORDERS_STORAGE_KEY = "marixica_orders_by_date";
const MAX_ORDERS_PER_DAY = 3;

function getOrdersCount(date: Date): number {
  try {
    const dateKey = format(date, "yyyy-MM-dd");
    const storage = localStorage.getItem(ORDERS_STORAGE_KEY);
    const orders = storage ? JSON.parse(storage) : {};
    return orders[dateKey] || 0;
  } catch {
    return 0;
  }
}

function incrementOrdersCount(date: Date): void {
  try {
    const dateKey = format(date, "yyyy-MM-dd");
    const storage = localStorage.getItem(ORDERS_STORAGE_KEY);
    const orders = storage ? JSON.parse(storage) : {};
    orders[dateKey] = (orders[dateKey] || 0) + 1;
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error("Error incrementing orders count:", error);
  }
}

function isDateDisabled(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);

  // Bloquear datas no passado (mas permitir hoje)
  if (checkDate.getTime() < today.getTime()) return true;

  // Bloquear domingos (0 = domingo)
  if (checkDate.getDay() === 0) return true;

  // Bloquear feriados
  const dateStr = format(checkDate, "dd-MM");
  if (FERIADOS_PORTUGAL.includes(dateStr)) return true;

  // Bloquear se limite de encomendas atingido
  try {
    if (getOrdersCount(checkDate) >= MAX_ORDERS_PER_DAY) return true;
  } catch (error) {
    console.error("Error checking orders:", error);
  }

  return false;
}

export function Encomendas() {
  // Estados do formulário
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [tipoBolo, setTipoBolo] = useState("");
  const [tipoBoloOutro, setTipoBoloOutro] = useState("");
  const [tamanho, setTamanho] = useState("");
  const [sabor, setSabor] = useState("");
  const [date, setDate] = useState<Date>();
  const [textoPersonalizado, setTextoPersonalizado] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [embalagemOferta, setEmbalagemOferta] = useState(false);
  const [metodoPagamento, setMetodoPagamento] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const showOutroField = tipoBolo === "outro";

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!nome.trim()) newErrors.nome = "Este campo é obrigatório";
    if (!email.trim()) newErrors.email = "Este campo é obrigatório";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      newErrors.email = "Email inválido";
    }
    if (!telefone.trim()) newErrors.telefone = "Este campo é obrigatório";
    else if (telefone.length < 9) newErrors.telefone = "Telefone inválido";

    if (!tipoBolo) newErrors.tipoBolo = "Este campo é obrigatório";
    if (tipoBolo === "outro" && !tipoBoloOutro.trim()) {
      newErrors.tipoBoloOutro = "Este campo é obrigatório";
    }
    if (!tamanho) newErrors.tamanho = "Este campo é obrigatório";
    if (!sabor) newErrors.sabor = "Este campo é obrigatório";
    if (!date) newErrors.dataEntrega = "Este campo é obrigatório";
    if (!metodoPagamento) newErrors.metodoPagamento = "Este campo é obrigatório";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Por favor, preencha todos os campos obrigatórios");
      return;
    }

    if (!date) {
      toast.error("Por favor selecione uma data de entrega/recolha");
      return;
    }

    setIsSubmitting(true);

    // Incrementar contador de encomendas
    incrementOrdersCount(date);

    // Preparar dados para email
    const tipoBoloFinal = tipoBolo === "outro" ? tipoBoloOutro : tipoBolo;
    const emailBody = `
NOVA ENCOMENDA DE BOLO - MARIXICA

--- INFORMAÇÕES DE CONTACTO ---
Nome: ${nome}
Email: ${email}
Telefone: ${telefone}

--- DETALHES DO BOLO ---
Tipo: ${tipoBoloFinal}
Tamanho: ${tamanho}
Sabor: ${sabor}
Data de Entrega/Recolha: ${format(date, "PPP", { locale: pt })}
${textoPersonalizado ? `Texto Personalizado: ${textoPersonalizado}` : ""}

--- OPÇÕES ADICIONAIS ---
Embalagem para Oferta: ${embalagemOferta ? "Sim" : "Não"}

--- PAGAMENTO ---
Método: ${metodoPagamento === "mbway" ? "MB WAY" : "Transferência Bancária"}

${observacoes ? `--- OBSERVAÇÕES ---\n${observacoes}` : ""}

---
Encomenda enviada através do website Marixica
Data de envio: ${format(new Date(), "PPP 'às' HH:mm", { locale: pt })}
    `.trim();

    // Criar link mailto
    const mailtoLink = `mailto:13rdbp07@gmail.com?subject=${encodeURIComponent(
      `Nova Encomenda - ${nome}`
    )}&body=${encodeURIComponent(emailBody)}`;

    // Abrir cliente de email
    window.location.href = mailtoLink;

    // Aguardar antes de mostrar confirmação
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Encomenda enviada!", {
      description: "O seu cliente de email foi aberto. Por favor, envie a mensagem para completar a encomenda.",
      duration: 6000,
    });

    // Resetar formulário
    setNome("");
    setEmail("");
    setTelefone("");
    setTipoBolo("");
    setTipoBoloOutro("");
    setTamanho("");
    setSabor("");
    setDate(undefined);
    setTextoPersonalizado("");
    setObservacoes("");
    setEmbalagemOferta(false);
    setMetodoPagamento("");
    setErrors({});
    setIsSubmitting(false);
  };

  return (
    <div className="py-16 bg-gradient-to-b from-white to-amber-50/30 min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">
            Encomendar Bolo
          </h1>
          <p className="text-base md:text-lg text-amber-800/70 max-w-2xl mx-auto">
            Preencha o formulário abaixo. Entraremos em contacto para confirmar a sua encomenda.
          </p>
        </motion.div>

        <motion.form
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm border border-amber-100 p-6 md:p-10 space-y-10"
        >
          {/* Informações de Contacto */}
          <section>
            <h2 className="text-xl md:text-2xl font-serif text-amber-900 mb-6 pb-3 border-b border-amber-100">
              Informações de Contacto
            </h2>
            <div className="space-y-5">
              <div>
                <Label htmlFor="nome" className="text-amber-900 mb-2 block">
                  Nome Completo <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="O seu nome"
                  className={errors.nome ? "border-red-400" : "border-amber-200"}
                />
                {errors.nome && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.nome}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-amber-900 mb-2 block">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className={errors.email ? "border-red-400" : "border-amber-200"}
                />
                {errors.email && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="telefone" className="text-amber-900 mb-2 block">
                  Telefone <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="telefone"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="+351 912 345 678"
                  className={errors.telefone ? "border-red-400" : "border-amber-200"}
                />
                {errors.telefone && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.telefone}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Detalhes do Bolo */}
          <section>
            <h2 className="text-xl md:text-2xl font-serif text-amber-900 mb-6 pb-3 border-b border-amber-100">
              Detalhes do Bolo
            </h2>
            <div className="space-y-5">
              <div>
                <Label htmlFor="tipoBolo" className="text-amber-900 mb-2 block">
                  Tipo de Bolo <span className="text-red-500">*</span>
                </Label>
                <Select value={tipoBolo} onValueChange={setTipoBolo}>
                  <SelectTrigger id="tipoBolo" className={errors.tipoBolo ? "border-red-400" : "border-amber-200"}>
                    <SelectValue placeholder="Selecione o tipo de bolo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aniversario">Bolo de Aniversário</SelectItem>
                    <SelectItem value="casamento">Bolo de Casamento</SelectItem>
                    <SelectItem value="batizado">Bolo de Batizado</SelectItem>
                    <SelectItem value="comunhao">Bolo de Comunhão</SelectItem>
                    <SelectItem value="celebracao">Bolo de Celebração</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
                {errors.tipoBolo && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.tipoBolo}
                  </p>
                )}
              </div>

              {showOutroField && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Label htmlFor="tipoBoloOutro" className="text-amber-900 mb-2 block">
                    Especifique o tipo de bolo <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="tipoBoloOutro"
                    value={tipoBoloOutro}
                    onChange={(e) => setTipoBoloOutro(e.target.value)}
                    placeholder="Descreva o tipo de bolo que pretende..."
                    rows={3}
                    className={errors.tipoBoloOutro ? "border-red-400" : "border-amber-200"}
                  />
                  {errors.tipoBoloOutro && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.tipoBoloOutro}
                    </p>
                  )}
                </motion.div>
              )}

              <div>
                <Label htmlFor="tamanho" className="text-amber-900 mb-2 block">
                  Tamanho / Porções <span className="text-red-500">*</span>
                </Label>
                <Select value={tamanho} onValueChange={setTamanho}>
                  <SelectTrigger id="tamanho" className={errors.tamanho ? "border-red-400" : "border-amber-200"}>
                    <SelectValue placeholder="Selecione o tamanho" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pequeno">Pequeno (6-8 pessoas)</SelectItem>
                    <SelectItem value="medio">Médio (10-12 pessoas)</SelectItem>
                    <SelectItem value="grande">Grande (15-20 pessoas)</SelectItem>
                    <SelectItem value="xlarge">Extra Grande (25+ pessoas)</SelectItem>
                  </SelectContent>
                </Select>
                {errors.tamanho && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.tamanho}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="sabor" className="text-amber-900 mb-2 block">
                  Sabor <span className="text-red-500">*</span>
                </Label>
                <Select value={sabor} onValueChange={setSabor}>
                  <SelectTrigger id="sabor" className={errors.sabor ? "border-red-400" : "border-amber-200"}>
                    <SelectValue placeholder="Selecione o sabor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="chocolate">Chocolate</SelectItem>
                    <SelectItem value="baunilha">Baunilha</SelectItem>
                    <SelectItem value="morango">Morango</SelectItem>
                    <SelectItem value="cenoura">Cenoura com Cobertura</SelectItem>
                    <SelectItem value="red-velvet">Red Velvet</SelectItem>
                    <SelectItem value="limao">Limão</SelectItem>
                    <SelectItem value="noz">Noz</SelectItem>
                    <SelectItem value="outro">Outro (especifique em observações)</SelectItem>
                  </SelectContent>
                </Select>
                {errors.sabor && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.sabor}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="dataEntrega" className="text-amber-900 mb-2 block">
                  Data de Entrega/Recolha <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dataEntrega"
                  type="date"
                  value={date ? format(date, "yyyy-MM-dd") : ""}
                  onChange={(e) => {
                    if (e.target.value) {
                      setDate(new Date(e.target.value));
                      // Limpar erro quando seleciona data
                      if (errors.dataEntrega) {
                        const newErrors = { ...errors };
                        delete newErrors.dataEntrega;
                        setErrors(newErrors);
                      }
                    }
                  }}
                  min={format(new Date(), "yyyy-MM-dd")}
                  className={errors.dataEntrega ? "border-red-400" : "border-amber-200"}
                />
                {errors.dataEntrega && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.dataEntrega}
                  </p>
                )}
                <p className="text-xs text-amber-800/60 mt-2">
                  Não aceitamos encomendas aos domingos e feriados nacionais.
                </p>
              </div>

              <div>
                <Label htmlFor="textoPersonalizado" className="text-amber-900 mb-2 block">
                  Texto Personalizado no Bolo
                </Label>
                <Input
                  id="textoPersonalizado"
                  value={textoPersonalizado}
                  onChange={(e) => setTextoPersonalizado(e.target.value)}
                  placeholder="Ex: Parabéns Maria!"
                  maxLength={50}
                  className="border-amber-200"
                />
                <p className="text-xs text-amber-800/60 mt-1">Opcional - Máximo 50 caracteres</p>
              </div>

              <div>
                <Label htmlFor="observacoes" className="text-amber-900 mb-2 block">
                  Observações Adicionais
                </Label>
                <Textarea
                  id="observacoes"
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  placeholder="Preferências de decoração, alergias, instruções especiais..."
                  rows={4}
                  className="border-amber-200"
                />
                <p className="text-xs text-amber-800/60 mt-1">Opcional</p>
              </div>
            </div>
          </section>

          {/* Opções Adicionais */}
          <section>
            <h2 className="text-xl md:text-2xl font-serif text-amber-900 mb-6 pb-3 border-b border-amber-100">
              Opções Adicionais
            </h2>
            <div className="space-y-4">
              <label
                htmlFor="embalagemOferta"
                className="flex items-start space-x-3 p-4 border border-amber-100 rounded-lg hover:bg-amber-50/50 cursor-pointer transition-colors"
              >
                <Checkbox
                  id="embalagemOferta"
                  checked={embalagemOferta}
                  onCheckedChange={(checked) => setEmbalagemOferta(checked as boolean)}
                  className="mt-0.5"
                />
                <div className="space-y-1 flex-1">
                  <div className="font-medium text-amber-900">Embalagem para Oferta</div>
                  <p className="text-sm text-amber-800/70">Caixa decorativa e laço especial</p>
                </div>
              </label>
            </div>
          </section>

          {/* Método de Pagamento */}
          <section>
            <h2 className="text-xl md:text-2xl font-serif text-amber-900 mb-6 pb-3 border-b border-amber-100">
              Método de Pagamento <span className="text-red-500">*</span>
            </h2>
            <RadioGroup value={metodoPagamento} onValueChange={setMetodoPagamento} className="space-y-3">
              <label
                htmlFor="mbway"
                className={`flex items-start space-x-3 p-4 border rounded-lg cursor-pointer transition-all ${
                  metodoPagamento === "mbway"
                    ? "border-amber-600 bg-amber-50 shadow-sm"
                    : "border-amber-100 hover:bg-amber-50/50"
                }`}
              >
                <RadioGroupItem value="mbway" id="mbway" className="mt-0.5" />
                <div className="space-y-1 flex-1">
                  <div className="font-medium text-amber-900">MB WAY</div>
                  <p className="text-sm text-amber-800/70">
                    Pagamento rápido e seguro através do MB WAY
                  </p>
                </div>
              </label>

              <label
                htmlFor="transferencia"
                className={`flex items-start space-x-3 p-4 border rounded-lg cursor-pointer transition-all ${
                  metodoPagamento === "transferencia"
                    ? "border-amber-600 bg-amber-50 shadow-sm"
                    : "border-amber-100 hover:bg-amber-50/50"
                }`}
              >
                <RadioGroupItem value="transferencia" id="transferencia" className="mt-0.5" />
                <div className="space-y-1 flex-1">
                  <div className="font-medium text-amber-900">Transferência Bancária</div>
                  <p className="text-sm text-amber-800/70">
                    Enviaremos os dados bancários após confirmação da encomenda
                  </p>
                </div>
              </label>
            </RadioGroup>
            {errors.metodoPagamento && (
              <p className="text-sm text-red-500 mt-2 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.metodoPagamento}
              </p>
            )}
          </section>

          {/* Submit */}
          <div className="pt-6 border-t border-amber-100">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white text-base md:text-lg py-6 rounded-xl shadow-sm transition-all hover:shadow-md"
            >
              {isSubmitting ? "A processar..." : "Enviar Encomenda"}
            </Button>
            <p className="text-sm text-center text-amber-800/60 mt-4 leading-relaxed">
              Ao enviar, o seu cliente de email será aberto com os dados da encomenda.
              <br />
              Entraremos em contacto para confirmar a disponibilidade e detalhes.
            </p>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
