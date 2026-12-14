/* Página "Sites": portfólio de sites e pacotes de criação, em PT, EN e ES.
   Valores em reais para todos os idiomas. */
window.SITES = (function(){
  const IMG = {eco:"assets/sites/ecosmais.jpg", cal:"assets/sites/calasans-gastronomia.jpg", inn:"assets/sites/innpulse-forum.jpg", rai:"assets/sites/raizes-do-futuro.jpg"};
  const URL = {eco:"https://ecosmais.com.br/", cal:"https://calasansgastronomia.com/", inn:"https://innpulseforum.com.br/", rai:"https://raizes-do-futuro-mvp.vercel.app/"};
  const work = (t)=>["eco","cal","inn","rai"].map((k,i)=>({img:IMG[k], url:URL[k], host:URL[k].replace(/^https:\/\//,"").replace(/\/$/,""), ...t[i]}));

  return {
  pt:{
    path:"sites", h:"Sites", intro:"Sites que eu construí para clientes e projetos, e os pacotes para quem quer um site novo, com ou sem CRM.",
    workH:"Sites no ar", visit:"visitar site", shotAlt:"Página inicial do site",
    work:work([
      {name:"Ecos", tag:"plataforma · Grupo Rede+", desc:"Site da plataforma de gestão de ecossistemas de inovação, com módulos, públicos atendidos e agendamento de demonstração."},
      {name:"Calasans Gastronomia", tag:"buffet · Salvador", desc:"Buffet para eventos e almoços corporativos, com calculadora de eventos, organizador de casamento e orçamento direto pelo WhatsApp."},
      {name:"Innpulse Forum", tag:"evento · inovação", desc:"Fórum de inovação no Salvador Convention Center: programação, rodada de negócios, Startup Cup e venda de ingressos."},
      {name:"Raízes do Futuro", tag:"MVP · blockchain e IA", desc:"MVP do projeto vencedor do UNICEF Youth Challenge: coleta de resíduos validada por IA e receita rastreável em blockchain."}
    ]),
    pkgH:"Pacotes", pkgP:"Escolha o formato. Todos têm design adaptado à sua marca, versão para celular e suporte depois da entrega.",
    tabs:["Sites","Sites + CRM"], tabsAria:"Tipo de pacote",
    want:"Quero este pacote", waMsg:"Olá, Milena! Vi seu portfólio e tenho interesse no pacote {p}.",
    lines:[
      {lead:"", labels:["Formato","Design","Contato","SEO","LGPD","Rodadas de ajuste","Treinamento","Suporte pós-entrega","Prazo"],
       plans:[
        {name:"Essencial", who:"Autônomo ou negócio que precisa de presença rápida", price:"R$ 1.100",
         vals:["Landing page (1 página, até 6 seções)","Layout personalizado, adaptado à marca","Botão de WhatsApp + formulário por e-mail","Básico (títulos, descrições, velocidade)","Política de privacidade","2","Não incluso","15 dias","7 a 10 dias úteis"]},
        {name:"Profissional", who:"Pequena empresa que quer passar credibilidade", price:"R$ 2.800",
         vals:["Site institucional com até 5 páginas","Design personalizado","WhatsApp + formulário + mapa","SEO on-page + Google Search Console + Analytics","Política + banner de cookies","2","30 min (como editar textos)","30 dias","15 a 20 dias úteis"]},
        {name:"Premium", who:"Empresa que quer gerar demanda pelo site", price:"R$ 5.500",
         vals:["Site com até 10 páginas + blog","Design autoral (feito do zero)","WhatsApp + formulários por objetivo","SEO on-page completo + estrutura de blog + Analytics com metas","Política + banner de cookies","3","1 h (editar páginas e publicar no blog)","30 dias","25 a 35 dias úteis"]}
       ]},
      {lead:"Aqui o site deixa de ser vitrine e vira entrada de clientes: todo contato cai num funil organizado, com origem do lead e lembretes de follow-up. O CRM pode ser montado em Notion (mais barato de manter) ou como painel próprio (Supabase), conforme o pacote.",
       labels:["Site incluso","Onde fica o CRM","Captura","Funil","Automações","Relatórios","Usuários","Treinamento","Suporte pós-entrega","Prazo"],
       plans:[
        {name:"Essencial + Leads", who:"Para começar a organizar os contatos", price:"R$ 1.900",
         vals:["Essencial","Base de leads no Notion","Formulário do site grava o lead direto no CRM","Lista com status (novo, em contato, fechado)","Aviso por e-mail a cada novo lead","Não incluso","1","30 min","30 dias","10 a 14 dias úteis"]},
        {name:"Profissional + CRM", who:"Para acompanhar cada venda por etapa", price:"R$ 4.500",
         vals:["Profissional","CRM no Notion","Formulário + origem do lead (UTM: Instagram, Google, indicação)","Kanban com etapas, responsável e valor","Aviso de novo lead + e-mail automático de boas-vindas ao cliente","Painel simples (leads por origem e por etapa)","Até 3","1 h","30 dias","20 a 25 dias úteis"]},
        {name:"Premium + CRM sob medida", who:"Para equipes comerciais com volume", price:"R$ 9.500",
         vals:["Premium","Painel web próprio com login (Supabase)","Todos os formulários + UTM + cadastro manual","Kanban, histórico de contato, tarefas e etapas configuráveis","Avisos, boas-vindas, lembrete de follow-up para lead parado e alertas de prazo","Dashboard com conversão por etapa, origem e período","Até 10","2 h + manual de uso","45 dias","35 a 50 dias úteis"]}
       ],
       foot:"<b>CRM avulso</b> (para quem já tem site): Notion com captura e funil por R$ 1.200; painel próprio a partir de R$ 4.000."}
    ],
    addH:"Adicionais", addCols:["Item","Preço"],
    adds:[["Página extra","R$ 300 por página"],["Textos do site (copy)","R$ 500 (Essencial) a R$ 1.200 (Premium)"],["Logo e identidade visual simples","a partir de R$ 700"],["Versão em outro idioma","40% do valor do site"],["Configuração de e-mail profissional (@empresa)","R$ 150"],["Integração com CRM que você já usa (HubSpot, RD Station, Pipedrive)","R$ 600 a R$ 1.200"],["Integração com WhatsApp (envio automático)","a partir de R$ 800 + custo da API"],["Migração de site antigo","a partir de R$ 500"],["Rodada extra de ajustes","R$ 200"]],
    careH:"Manutenção mensal", careP:"Horas que não forem usadas no mês não acumulam.", month:"/mês",
    care:[{name:"Site Cuidado", price:"R$ 150", inc:"Atualizações, backup, segurança, monitoramento e até 1 h de alterações"},{name:"Site + CRM", price:"R$ 350", inc:"Tudo do anterior + ajustes no funil e nas automações, até 3 h"},{name:"Evolução", price:"R$ 650", inc:"Até 8 h por mês para novas páginas, automações e relatórios"}],
    outH:"Não está incluso (custo do cliente)",
    out:["Domínio (.com.br por volta de R$ 40 por ano)","Hospedagem (R$ 10 a R$ 80 por mês), que pode ficar sob a minha gestão","Planos pagos de ferramentas: Notion, Supabase, Lovable, API de WhatsApp, temas ou plugins premium","Fotos profissionais e tráfego pago"],
    payH:"Condições de pagamento",
    pay:["50% na assinatura e 50% na entrega (Premium e acima: 40% / 30% / 30% por etapa)","Pix à vista: 5% de desconto","Cartão: até 6x, com os juros por conta do cliente","Proposta válida por 15 dias","O prazo começa a contar quando você envia textos, logo e acessos"],
    ctaH:"Vamos montar o seu?", ctaP:"Me conte sobre o seu negócio e eu indico o pacote que faz sentido.", ctaBtn:"Pedir orçamento no WhatsApp", ctaMsg:"Olá, Milena! Vi seu portfólio e quero um orçamento de site."
  },

  en:{
    path:"sites", h:"Websites", intro:"Websites I built for clients and projects, plus packages for anyone who wants a new site, with or without a CRM.",
    workH:"Live websites", visit:"visit site", shotAlt:"Website home page",
    work:work([
      {name:"Ecos", tag:"platform · Grupo Rede+", desc:"Website for an innovation ecosystem management platform, with modules, audiences served and demo booking."},
      {name:"Calasans Gastronomia", tag:"catering · Salvador", desc:"Event and corporate catering, with an event calculator, a wedding planner and quotes straight to WhatsApp."},
      {name:"Innpulse Forum", tag:"event · innovation", desc:"Innovation forum at the Salvador Convention Center: agenda, business matchmaking, Startup Cup and ticket sales."},
      {name:"Raízes do Futuro", tag:"MVP · blockchain and AI", desc:"MVP of the UNICEF Youth Challenge winning project: AI-validated waste collection and revenue tracked on blockchain."}
    ]),
    pkgH:"Packages", pkgP:"Pick a format. Every package includes a design adapted to your brand, a mobile version and post-launch support. Prices in Brazilian reais (R$).",
    tabs:["Websites","Websites + CRM"], tabsAria:"Package type",
    want:"I want this package", waMsg:"Hi Milena! I saw your portfolio and I'm interested in the {p} package.",
    lines:[
      {lead:"", labels:["Format","Design","Contact","SEO","Privacy (LGPD)","Revision rounds","Training","Post-launch support","Timeline"],
       plans:[
        {name:"Essential", who:"Freelancers or businesses that need a quick presence", price:"R$ 1,100",
         vals:["Landing page (1 page, up to 6 sections)","Custom layout adapted to your brand","WhatsApp button + email form","Basic (titles, descriptions, speed)","Privacy policy","2","Not included","15 days","7 to 10 business days"]},
        {name:"Professional", who:"Small companies that want to build credibility", price:"R$ 2,800",
         vals:["Company website with up to 5 pages","Custom design","WhatsApp + form + map","On-page SEO + Google Search Console + Analytics","Policy + cookie banner","2","30 min (how to edit text)","30 days","15 to 20 business days"]},
        {name:"Premium", who:"Companies that want the site to generate demand", price:"R$ 5,500",
         vals:["Website with up to 10 pages + blog","Original design (built from scratch)","WhatsApp + goal-specific forms","Full on-page SEO + blog structure + Analytics with goals","Policy + cookie banner","3","1 h (edit pages and publish on the blog)","30 days","25 to 35 business days"]}
       ]},
      {lead:"Here the website stops being a storefront and becomes a source of clients: every contact lands in an organized funnel, with lead source and follow-up reminders. The CRM can be built in Notion (cheaper to maintain) or as a custom dashboard (Supabase), depending on the package.",
       labels:["Website included","Where the CRM lives","Capture","Funnel","Automations","Reports","Users","Training","Post-launch support","Timeline"],
       plans:[
        {name:"Essential + Leads", who:"To start organizing your contacts", price:"R$ 1,900",
         vals:["Essential","Lead base in Notion","Website form saves the lead straight to the CRM","List with status (new, in contact, closed)","Email alert for every new lead","Not included","1","30 min","30 days","10 to 14 business days"]},
        {name:"Professional + CRM", who:"To follow every sale stage by stage", price:"R$ 4,500",
         vals:["Professional","CRM in Notion","Form + lead source (UTM: Instagram, Google, referral)","Kanban with stages, owner and value","New lead alert + automatic welcome email to the client","Simple dashboard (leads by source and stage)","Up to 3","1 h","30 days","20 to 25 business days"]},
        {name:"Premium + custom CRM", who:"For sales teams with volume", price:"R$ 9,500",
         vals:["Premium","Custom web dashboard with login (Supabase)","All forms + UTM + manual entry","Kanban, contact history, tasks and configurable stages","Alerts, welcome emails, follow-up reminders for idle leads and deadline alerts","Dashboard with conversion by stage, source and period","Up to 10","2 h + user manual","45 days","35 to 50 business days"]}
       ],
       foot:"<b>Standalone CRM</b> (if you already have a website): Notion with capture and funnel for R$ 1,200; custom dashboard from R$ 4,000."}
    ],
    addH:"Add-ons", addCols:["Item","Price"],
    adds:[["Extra page","R$ 300 per page"],["Website copy","R$ 500 (Essential) to R$ 1,200 (Premium)"],["Simple logo and visual identity","from R$ 700"],["Version in another language","40% of the website price"],["Professional email setup (@company)","R$ 150"],["Integration with the CRM you already use (HubSpot, RD Station, Pipedrive)","R$ 600 to R$ 1,200"],["WhatsApp integration (automatic messages)","from R$ 800 + API cost"],["Migration from an old website","from R$ 500"],["Extra revision round","R$ 200"]],
    careH:"Monthly maintenance", careP:"Unused hours do not roll over to the next month.", month:"/month",
    care:[{name:"Site Care", price:"R$ 150", inc:"Updates, backup, security, monitoring and up to 1 h of changes"},{name:"Site + CRM", price:"R$ 350", inc:"Everything above + funnel and automation tweaks, up to 3 h"},{name:"Growth", price:"R$ 650", inc:"Up to 8 h a month for new pages, automations and reports"}],
    outH:"Not included (client costs)",
    out:["Domain (.com.br around R$ 40 a year)","Hosting (R$ 10 to R$ 80 a month), which I can manage for you","Paid tool plans: Notion, Supabase, Lovable, WhatsApp API, premium themes or plugins","Professional photos and paid ads"],
    payH:"Payment terms",
    pay:["50% on signing and 50% on delivery (Premium and above: 40% / 30% / 30% by stage)","Pix upfront: 5% discount","Card: up to 6 installments, interest paid by the client","Quote valid for 15 days","The timeline starts once you send the copy, logo and access"],
    ctaH:"Shall we build yours?", ctaP:"Tell me about your business and I'll suggest the package that fits.", ctaBtn:"Get a quote on WhatsApp", ctaMsg:"Hi Milena! I saw your portfolio and I'd like a quote for a website."
  },

  es:{
    path:"sitios", h:"Sitios web", intro:"Sitios que construí para clientes y proyectos, y los paquetes para quien quiere un sitio nuevo, con o sin CRM.",
    workH:"Sitios en línea", visit:"visitar sitio", shotAlt:"Página de inicio del sitio",
    work:work([
      {name:"Ecos", tag:"plataforma · Grupo Rede+", desc:"Sitio de la plataforma de gestión de ecosistemas de innovación, con módulos, públicos atendidos y agenda de demostraciones."},
      {name:"Calasans Gastronomia", tag:"catering · Salvador", desc:"Catering para eventos y almuerzos corporativos, con calculadora de eventos, organizador de bodas y cotización directa por WhatsApp."},
      {name:"Innpulse Forum", tag:"evento · innovación", desc:"Foro de innovación en el Salvador Convention Center: programa, rueda de negocios, Startup Cup y venta de entradas."},
      {name:"Raízes do Futuro", tag:"MVP · blockchain e IA", desc:"MVP del proyecto ganador del UNICEF Youth Challenge: recolección de residuos validada por IA e ingresos rastreables en blockchain."}
    ]),
    pkgH:"Paquetes", pkgP:"Elige el formato. Todos incluyen diseño adaptado a tu marca, versión para celular y soporte después de la entrega. Precios en reales brasileños (R$).",
    tabs:["Sitios","Sitios + CRM"], tabsAria:"Tipo de paquete",
    want:"Quiero este paquete", waMsg:"¡Hola, Milena! Vi tu portafolio y me interesa el paquete {p}.",
    lines:[
      {lead:"", labels:["Formato","Diseño","Contacto","SEO","Privacidad (LGPD)","Rondas de ajustes","Capacitación","Soporte posentrega","Plazo"],
       plans:[
        {name:"Esencial", who:"Autónomos o negocios que necesitan presencia rápida", price:"R$ 1.100",
         vals:["Landing page (1 página, hasta 6 secciones)","Diseño personalizado, adaptado a la marca","Botón de WhatsApp + formulario por correo","Básico (títulos, descripciones, velocidad)","Política de privacidad","2","No incluida","15 días","7 a 10 días hábiles"]},
        {name:"Profesional", who:"Pequeñas empresas que quieren transmitir credibilidad", price:"R$ 2.800",
         vals:["Sitio institucional de hasta 5 páginas","Diseño personalizado","WhatsApp + formulario + mapa","SEO on-page + Google Search Console + Analytics","Política + banner de cookies","2","30 min (cómo editar textos)","30 días","15 a 20 días hábiles"]},
        {name:"Premium", who:"Empresas que quieren generar demanda con el sitio", price:"R$ 5.500",
         vals:["Sitio de hasta 10 páginas + blog","Diseño de autor (hecho desde cero)","WhatsApp + formularios por objetivo","SEO on-page completo + estructura de blog + Analytics con metas","Política + banner de cookies","3","1 h (editar páginas y publicar en el blog)","30 días","25 a 35 días hábiles"]}
       ]},
      {lead:"Aquí el sitio deja de ser una vitrina y se convierte en entrada de clientes: cada contacto cae en un embudo organizado, con el origen del lead y recordatorios de seguimiento. El CRM puede montarse en Notion (más barato de mantener) o como panel propio (Supabase), según el paquete.",
       labels:["Sitio incluido","Dónde vive el CRM","Captura","Embudo","Automatizaciones","Informes","Usuarios","Capacitación","Soporte posentrega","Plazo"],
       plans:[
        {name:"Esencial + Leads", who:"Para empezar a organizar los contactos", price:"R$ 1.900",
         vals:["Esencial","Base de leads en Notion","El formulario del sitio guarda el lead directo en el CRM","Lista con estado (nuevo, en contacto, cerrado)","Aviso por correo con cada nuevo lead","No incluidos","1","30 min","30 días","10 a 14 días hábiles"]},
        {name:"Profesional + CRM", who:"Para seguir cada venta por etapa", price:"R$ 4.500",
         vals:["Profesional","CRM en Notion","Formulario + origen del lead (UTM: Instagram, Google, recomendación)","Kanban con etapas, responsable y valor","Aviso de nuevo lead + correo automático de bienvenida al cliente","Panel simple (leads por origen y por etapa)","Hasta 3","1 h","30 días","20 a 25 días hábiles"]},
        {name:"Premium + CRM a medida", who:"Para equipos comerciales con volumen", price:"R$ 9.500",
         vals:["Premium","Panel web propio con inicio de sesión (Supabase)","Todos los formularios + UTM + registro manual","Kanban, historial de contacto, tareas y etapas configurables","Avisos, bienvenida, recordatorio de seguimiento para leads parados y alertas de plazo","Dashboard con conversión por etapa, origen y período","Hasta 10","2 h + manual de uso","45 días","35 a 50 días hábiles"]}
       ],
       foot:"<b>CRM por separado</b> (para quien ya tiene sitio): Notion con captura y embudo por R$ 1.200; panel propio desde R$ 4.000."}
    ],
    addH:"Adicionales", addCols:["Ítem","Precio"],
    adds:[["Página extra","R$ 300 por página"],["Textos del sitio (copy)","R$ 500 (Esencial) a R$ 1.200 (Premium)"],["Logo e identidad visual simple","desde R$ 700"],["Versión en otro idioma","40% del valor del sitio"],["Configuración de correo profesional (@empresa)","R$ 150"],["Integración con el CRM que ya usas (HubSpot, RD Station, Pipedrive)","R$ 600 a R$ 1.200"],["Integración con WhatsApp (envío automático)","desde R$ 800 + costo de la API"],["Migración de un sitio antiguo","desde R$ 500"],["Ronda extra de ajustes","R$ 200"]],
    careH:"Mantenimiento mensual", careP:"Las horas que no se usen en el mes no se acumulan.", month:"/mes",
    care:[{name:"Sitio Cuidado", price:"R$ 150", inc:"Actualizaciones, respaldo, seguridad, monitoreo y hasta 1 h de cambios"},{name:"Sitio + CRM", price:"R$ 350", inc:"Todo lo anterior + ajustes en el embudo y las automatizaciones, hasta 3 h"},{name:"Evolución", price:"R$ 650", inc:"Hasta 8 h al mes para nuevas páginas, automatizaciones e informes"}],
    outH:"No incluido (costo del cliente)",
    out:["Dominio (.com.br alrededor de R$ 40 al año)","Hosting (R$ 10 a R$ 80 al mes), que puedo gestionar por ti","Planes pagos de herramientas: Notion, Supabase, Lovable, API de WhatsApp, temas o plugins premium","Fotos profesionales y publicidad paga"],
    payH:"Condiciones de pago",
    pay:["50% a la firma y 50% a la entrega (Premium en adelante: 40% / 30% / 30% por etapa)","Pix al contado: 5% de descuento","Tarjeta: hasta 6 cuotas, con intereses a cargo del cliente","Propuesta válida por 15 días","El plazo empieza cuando envías textos, logo y accesos"],
    ctaH:"¿Armamos el tuyo?", ctaP:"Cuéntame sobre tu negocio y te indico el paquete que tiene sentido.", ctaBtn:"Pedir cotización por WhatsApp", ctaMsg:"¡Hola, Milena! Vi tu portafolio y quiero una cotización de sitio web."
  }
  };
})();
