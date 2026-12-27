import { useState, useEffect, useRef } from "react";
import { Scissors, Clock, Check, User, MessageCircle } from "lucide-react";

const NUMERO_WHATSAPP = "5514999999999"; // trocar pelo número da barbearia

const servicos = [
  { id: 1, nome: "Corte social", descricao: "Tesoura e máquina, acabamento na navalha", preco: 35, duracao: "40 min" },
  { id: 2, nome: "Degradê", descricao: "Fade na régua, do zero ao topo", preco: 40, duracao: "45 min" },
  { id: 3, nome: "Barba", descricao: "Toalha quente, navalha e óleo finalizador", preco: 30, duracao: "30 min" },
  { id: 4, nome: "Corte + Barba", descricao: "Combo completo para sair renovado", preco: 60, duracao: "1h10" },
  { id: 5, nome: "Pezinho", descricao: "Acabamento do contorno e nuca", preco: 15, duracao: "15 min" },
  { id: 6, nome: "Sobrancelha", descricao: "Desenho e limpeza na navalha", preco: 15, duracao: "15 min" },
];

const barbeiros = [
  { id: 1, nome: "Matheus", especialidade: "Degradê e desenhos" },
  { id: 2, nome: "Rafael", especialidade: "Barba e navalha" },
  { id: 3, nome: "Lucas", especialidade: "Corte social e infantil" },
];

const horarios = [
  "09:00", "09:40", "10:20", "11:00", "11:40",
  "13:00", "13:40", "14:20", "15:00", "15:40",
  "16:20", "17:00", "17:40", "18:20",
];

function SegueMouse() {
  const ref = useRef(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let x = mouseX;
    let y = mouseY;
    let quadro;

    function aoMover(e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    function animar() {
      x += (mouseX - x) * 0.16;
      y += (mouseY - y) * 0.16;
      if (ref.current) {
        ref.current.style.transform = `translate(${x}px, ${y}px)`;
      }
      quadro = requestAnimationFrame(animar);
    }

    window.addEventListener("mousemove", aoMover);
    quadro = requestAnimationFrame(animar);
    return () => {
      window.removeEventListener("mousemove", aoMover);
      cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <div ref={ref} className="segue-mouse">
      <div className="brilho" />
      <Scissors className="tesoura animacao-balancar h-6 w-6" />
    </div>
  );
}

export default function App() {
  const [servicoEscolhido, setServicoEscolhido] = useState(null);
  const [barbeiroEscolhido, setBarbeiroEscolhido] = useState(null);
  const [dia, setDia] = useState("");
  const [horarioEscolhido, setHorarioEscolhido] = useState(null);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  const hoje = new Date().toISOString().split("T")[0];
  const completo =
    servicoEscolhido && barbeiroEscolhido && dia && horarioEscolhido &&
    nome.trim() && telefone.trim();

  function enviarAgendamento() {
    const dataFormatada = new Date(dia + "T12:00:00").toLocaleDateString("pt-BR");
    const mensagem =
      `Olá! Quero agendar um horário 💈\n\n` +
      `*Serviço:* ${servicoEscolhido.nome} (R$ ${servicoEscolhido.preco.toFixed(2).replace(".", ",")})\n` +
      `*Barbeiro:* ${barbeiroEscolhido.nome}\n` +
      `*Dia:* ${dataFormatada}\n` +
      `*Horário:* ${horarioEscolhido}\n\n` +
      `*Nome:* ${nome}\n` +
      `*Telefone:* ${telefone}`;
    const link = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
    window.open(link, "_blank");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
      <SegueMouse />

      <div className="animacao-luzes pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="animacao-luzes-lenta pointer-events-none absolute -right-32 top-64 h-96 w-96 rounded-full bg-orange-600/15 blur-3xl" />
      <div className="animacao-luzes pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />

      <div className="faixa-barbearia relative" />
      <header className="relative border-b border-zinc-800/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Scissors className="animacao-balancar h-6 w-6 text-amber-400" />
            <span className="text-lg font-bold">Barbearia do Matheus</span>
          </div>
          <span className="flex items-center gap-1 text-sm text-zinc-400">
            <Clock className="h-4 w-4" /> Seg a Sáb, 9h às 19h
          </span>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-4 py-12">
        <h1 className="animacao-subir text-center text-4xl font-extrabold sm:text-5xl">
          Corte na régua, <span className="texto-brilhante">sem espera</span>
        </h1>
        <p
          className="animacao-subir mx-auto mt-4 max-w-xl text-center text-zinc-400"
          style={{ animationDelay: "0.15s" }}
        >
          Escolha o serviço, o barbeiro e o horário. O agendamento chega
          organizado no WhatsApp da barbearia.
        </p>

        <h2 className="animacao-subir mt-12 text-xl font-bold" style={{ animationDelay: "0.3s" }}>
          1. Escolha o serviço
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico, indice) => {
            const escolhido = servicoEscolhido?.id === servico.id;
            return (
              <button
                key={servico.id}
                onClick={() => setServicoEscolhido(servico)}
                style={{ animationDelay: `${0.35 + indice * 0.1}s` }}
                className={`animacao-subir cartao-3d rounded-2xl border p-5 text-left active:scale-95 ${
                  escolhido
                    ? "border-amber-400 bg-amber-400/10"
                    : "border-zinc-800 bg-zinc-900/80 hover:border-amber-400/60"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-bold">{servico.nome}</span>
                  {escolhido && <Check className="animacao-estourar h-5 w-5 text-amber-400" />}
                </div>
                <p className="mt-1 text-sm text-zinc-400">{servico.descricao}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-amber-400">
                    R$ {servico.preco.toFixed(2).replace(".", ",")}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-zinc-400">
                    <Clock className="h-4 w-4" /> {servico.duracao}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <h2 className="mt-12 text-xl font-bold">2. Escolha o barbeiro</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {barbeiros.map((barbeiro) => {
            const escolhido = barbeiroEscolhido?.id === barbeiro.id;
            return (
              <button
                key={barbeiro.id}
                onClick={() => setBarbeiroEscolhido(barbeiro)}
                className={`cartao-3d rounded-2xl border p-5 text-left active:scale-95 ${
                  escolhido
                    ? "border-amber-400 bg-amber-400/10"
                    : "border-zinc-800 bg-zinc-900/80 hover:border-amber-400/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="animacao-flutuar flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800">
                    <User className="h-6 w-6 text-amber-400" />
                  </span>
                  {escolhido && <Check className="animacao-estourar h-5 w-5 text-amber-400" />}
                </div>
                <p className="mt-3 font-bold">{barbeiro.nome}</p>
                <p className="text-sm text-zinc-400">{barbeiro.especialidade}</p>
              </button>
            );
          })}
        </div>

        <h2 className="mt-12 text-xl font-bold">3. Escolha o dia e o horário</h2>
        <input
          type="date"
          min={hoje}
          value={dia}
          onChange={(e) => setDia(e.target.value)}
          className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white [color-scheme:dark]"
        />
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
          {horarios.map((horario) => {
            const escolhido = horarioEscolhido === horario;
            return (
              <button
                key={horario}
                onClick={() => setHorarioEscolhido(horario)}
                className={`rounded-xl border px-3 py-3 font-bold transition hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/20 active:scale-90 ${
                  escolhido
                    ? "border-amber-400 bg-amber-400 text-zinc-950"
                    : "border-zinc-800 bg-zinc-900/80 hover:border-amber-400/60"
                }`}
              >
                {horario}
              </button>
            );
          })}
        </div>

        <h2 className="mt-12 text-xl font-bold">4. Seus dados</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Seu WhatsApp (com DDD)"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <button
          onClick={enviarAgendamento}
          disabled={!completo}
          className={`mt-10 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-bold transition ${
            completo
              ? "animacao-pulsar bg-green-500 text-white hover:scale-[1.02] hover:bg-green-400 active:scale-95"
              : "cursor-not-allowed bg-zinc-800 text-zinc-500"
          }`}
        >
          <MessageCircle className="h-6 w-6" />
          Confirmar agendamento no WhatsApp
        </button>
        {!completo && (
          <p className="mt-3 text-center text-sm text-zinc-500">
            Escolha serviço, barbeiro, dia, horário e preencha seus dados para liberar o botão.
          </p>
        )}
      </main>
      <div className="faixa-barbearia relative" />
    </div>
  );
}