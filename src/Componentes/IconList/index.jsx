
export default function IconList() {
  const iconList = [
    { 
      name: "hubsoft", 
      card: "Home", 
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"],  
      link: "https://rdfnet.hubsoft.com.br/dashboard"}, 
    { 
      name: "callcenter", 
      card: "Home", 
      setor: ["gestao", "callcenter", "agendamento"],  
      link: "https://rdfnet.com.br/callcenter/"}, 
    { 
      name: "chatmix", 
      card: "Home", 
      setor: ["gestao", "callcenter", "agendamento", "financeiro"],  
      link: "https://srv2.chatmix.com.br"}, 
    { 
      name: "sat", 
      card:"Análise", 
      setor: ["gestao", "callcenter", "agendamento", "estoque", "infraestrutura", "wireless"],    
      link: "https://rdfnet.com.br/sat/index.html"}, 
    { 
      name: "grafana", 
      card:"Análise", 
      setor: ["gestao", "infraestrutura", "wireless"],    
      link: "http://grafana.rdfnet.com.br:3000/login"},
    { 
      name: "made4graph", 
      card:"Análise", 
      setor: ["gestao", "callcenter", "agendamento"],    
      link: "https://made4graph.rdfnet.com.br/dashboard"},
    { 
      name: "spotify", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://open.spotify.com/intl-pt"}, 
    { 
      name: "fiberschool", 
      card:"Academia", 
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"],     
      link: "https://academia.rdftelecom.com.br/area/vitrine"},
    { 
      name: "trello", 
      card:"Utilitários",
      setor: ["gestao", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://trello.com/pt-BR"},
    { 
      name: "chatgpt", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://chatgpt.com/"},
    { 
      name: "gemini", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://gemini.google.com/?hl=pt-BR"},
    { 
      name: "youtube", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://www.youtube.com/"},
    { 
      name: "tutoriais", 
      card:"links", 
      setor: ["gestao","financeiro", "callcenter", "agendamento"],  
      link: "https://rdfnet.com.br/tutoriais/"},
    { 
      name: "atualizacoes", 
      card:"links", 
      setor: ["gestao", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://firmware.rdfnet.com.br/"},
    { 
      name: "predio", 
      card:"Ferramentas",
      setor: ["gestao", "estoque"], 
      link: "https://gevcjtm.com/"},
    { 
      name: "almoço", 
      card:"Ferramentas",
      setor: ["gestao", "estoque"], 
      link: "https://meal-scribe-sync.lovable.app/"},
    { 
      name: "frota", 
      card:"Ferramentas",
      setor: ["gestao", "estoque"], 
      link: "https://controldefrota.lovable.app/auth"},
    { 
      name: "compras", 
      card:"Ferramentas",
      setor: ["gestao", "estoque"], 
      link: "https://paymsg-gen.lovable.app/auth"},
    { 
      name: "routegenius", 
      card:"ferramentas",
      setor: ["gestao", "agendamento", "callcenter", "estoque", "wireless"], 
      link: "https://direcionamentoroutegenius.rdfnet.com.br/"},
  
  ];
  return iconList
}