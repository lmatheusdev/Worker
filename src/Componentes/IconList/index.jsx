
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
      name: "opa", 
      card: "Home", 
      setor: ["gestao", "callcenter", "agendamento", "financeiro"],  
      link: "https://rdfnet.opasuite.com.br/dashboards/attendant"},
      { 
      name: "telegram", 
      card: "Home", 
      setor: ["gestao", "callcenter", "agendamento", "financeiro", "rh"],  
      link: "https://web.telegram.org"},
    { 
      name: "wpp", 
      card: "Home", 
      setor: ["gestao", "callcenter", "agendamento", "financeiro", "rh"],  
      link: "https://web.whatsapp.com/"},
    { 
      name: "gmail", 
      card: "Home", 
      setor: ["gestao", "callcenter", "agendamento", "financeiro", "rh"],  
      link: "https://mail.google.com/mail/u/0/#inbox"},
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
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"], 
      link: "https://open.spotify.com/intl-pt"}, 
    { 
      name: "fiberschool", 
      card:"Academia", 
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"],     
      link: "https://academia.rdftelecom.com.br/area/vitrine"},
      { 
      name: "youtube", 
      card:"Academia",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"], 
      link: "https://www.youtube.com/"},
    { 
      name: "trello", 
      card:"Utilitários",
      setor: ["gestao", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "financeiro", "rh"], 
      link: "https://trello.com/pt-BR"},
    { 
      name: "chatgpt", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"], 
      link: "https://chatgpt.com/"},
    { 
      name: "gemini", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"], 
      link: "https://gemini.google.com/?hl=pt-BR"},
    { 
      name: "claude", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"], 
      link: "https://claude.ai/"},
      { 
      name: "grok", 
      card:"Utilitários",
      setor: ["gestao","financeiro", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento", "rh"], 
      link: "https://grok.com/"},
    { 
      name: "tutoriais", 
      card:"links", 
      setor: ["gestao","financeiro", "callcenter", "agendamento"],  
      link: "https://rdfnet.com.br/tutoriais/"},
    { 
      name: "atualizar", 
      card:"links", 
      setor: ["gestao", "estoque", "callcenter", "infraestrutura", "wireless", "agendamento"], 
      link: "https://firmware.rdfnet.com.br/"},
    // { 
    //   name: "predio", 
    //   card:"Ferramentas",
    //   setor: ["gestao", "estoque"], 
    //   link: "https://gevcjtm.com/"},
    { 
      name: "refeicao", 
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
      name: "rotas", 
      card:"Ferramentas",
      setor: ["gestao", "agendamento", "callcenter", "estoque", "wireless"], 
      link: "https://direcionamentoroutegenius.rdfnet.com.br/"},
  
  ];
  return iconList
}