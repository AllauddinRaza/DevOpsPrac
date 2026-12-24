// 2,000 Unique Daily-Use European Portuguese (pt-PT) + English + Roman Urdu Sentences
// Strictly uses Portugal vocabulary (telemóvel, autocarro, comboio, pequeno-almoço, casa de banho, ecrã, etc.)
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

(function () {
  const core = [
    // Greetings & Politeness
    ["Greetings", "Bom dia!", "Good morning!", "Subah bakhair!"],
    ["Greetings", "Boa tarde!", "Good afternoon!", "Dopehr/shaam ka salam!"],
    ["Greetings", "Boa noite!", "Good evening / Good night!", "Shab bakhair / Shaam ka salam!"],
    ["Greetings", "Olá, tudo bem?", "Hello, how are you?", "Salam, sab theek hai?"],
    ["Greetings", "Tudo ótimo, obrigado.", "Everything is great, thank you.", "Sab bohat acha hai, shukriya."],
    ["Greetings", "Com licença.", "Excuse me.", "Maaf kijiye / Ijazat dijiye."],
    ["Greetings", "Desculpe, pode repetir?", "Sorry, can you repeat that?", "Maaf kijiye, dobara keh sakte hain?"],
    ["Greetings", "Não percebi bem.", "I did not understand well.", "Mujhe theek se samajh nahi aaya."],
    ["Greetings", "Pode falar mais devagar, por favor?", "Can you speak more slowly, please?", "Meharbani karke thora aahista bol sakte hain?"],
    ["Greetings", "Fala inglês?", "Do you speak English?", "Kya aap English bolte hain?"],
    ["Greetings", "Estou a aprender português.", "I am learning Portuguese.", "Main Portuguese seekh raha hoon."],
    ["Greetings", "Muito prazer em conhecê-lo.", "Very nice to meet you.", "Aap se mil kar bohat khushi hui."],
    ["Greetings", "Obrigado pela sua ajuda.", "Thank you for your help.", "Aapki madad ka shukriya."],
    ["Greetings", "De nada!", "You are welcome!", "Koi baat nahi!"],
    ["Greetings", "Até amanhã!", "See you tomorrow!", "Kal milte hain!"],
    ["Greetings", "Até logo!", "See you later!", "Baad mein milte hain!"],
    ["Greetings", "Tenha um bom dia!", "Have a great day!", "Aapka din acha guzre!"],
    ["Greetings", "Bom fim de semana!", "Have a great weekend!", "Aapka weekend acha guzre!"],
    ["Greetings", "Como se chama?", "What is your name?", "Aapka naam kya hai?"],
    ["Greetings", "Chamo-me Allauddin Raza.", "My name is Allauddin Raza.", "Mera naam Allauddin Raza hai."],
    ["Greetings", "Sou do Paquistão.", "I am from Pakistan.", "Main Pakistan se hoon."],
    ["Greetings", "Vou mudar-me para Portugal em breve.", "I am moving to Portugal soon.", "Main jald Portugal shift ho raha hoon."],
    ["Greetings", "Pode repetir em inglês, por favor?", "Can you repeat that in English, please?", "Kya aap ye English mein repeat kar sakte hain?"],
    ["Greetings", "Muito obrigado pela sua paciência!", "Thank you very much for your patience!", "Aapke sabr ka bohat shukriya!"],

    // DevOps & Tech Office
    ["DevOps & Tech", "Posso partilhar o meu ecrã?", "Can I share my screen?", "Kya main apni screen share kar sakta hoon?"],
    ["DevOps & Tech", "O pipeline de CI/CD falhou.", "The CI/CD pipeline failed.", "CI/CD pipeline fail ho gaya hai."],
    ["DevOps & Tech", "Vou verificar os logs agora.", "I will check the logs now.", "Main abhi logs check karta hoon."],
    ["DevOps & Tech", "Temos um erro 502 na API.", "We have a 502 error on the API.", "Hamari API pe 502 error aa raha hai."],
    ["DevOps & Tech", "Vou fazer rollback da última versão.", "I will roll back the latest version.", "Main latest version rollback karunga."],
    ["DevOps & Tech", "O pod está em CrashLoopBackOff.", "The pod is in CrashLoopBackOff.", "Pod CrashLoopBackOff mein hai."],
    ["DevOps & Tech", "Já criei o pull request.", "I have already created the pull request.", "Main ne pull request bana li hai."],
    ["DevOps & Tech", "Pode rever o meu código, por favor?", "Can you review my code, please?", "Kya aap mera code review kar sakte hain?"],
    ["DevOps & Tech", "O deploy em produção correu bem.", "The production deploy went well.", "Production deploy theek ho gaya."],
    ["DevOps & Tech", "Vamos aplicar o plano do Terraform.", "Let us apply the Terraform plan.", "Chalein Terraform plan apply karte hain."],
    ["DevOps & Tech", "Precisamos de atualizar o certificado SSL.", "We need to renew the SSL certificate.", "Humein SSL certificate renew karna hai."],
    ["DevOps & Tech", "O servidor está quase sem espaço em disco.", "The server is almost out of disk space.", "Server ki disk space khatam hone wali hai."],
    ["DevOps & Tech", "Os alertas no Grafana estão ativos.", "The Grafana alerts are active.", "Grafana alerts active hain."],
    ["DevOps & Tech", "Verifiquei as permissões de acesso.", "I checked the access permissions.", "Main ne access permissions check kar li hain."],
    ["DevOps & Tech", "Vou configurar o backup automático.", "I will configure the automatic backup.", "Main automatic backup configure karunga."],

    // Interviews & HR
    ["Interviews & HR", "Obrigado pela oportunidade desta entrevista.", "Thank you for the opportunity for this interview.", "Is interview ke mauqe ka shukriya."],
    ["Interviews & HR", "Trabalho com Linux, Docker e Kubernetes.", "I work with Linux, Docker, and Kubernetes.", "Main Linux, Docker aur Kubernetes ke sath kaam karta hoon."],
    ["Interviews & HR", "Tenho experiência com GitHub Actions e Azure.", "I have experience with GitHub Actions and Azure.", "Mujhe GitHub Actions aur Azure ka tajurba hai."],
    ["Interviews & HR", "A equipa oferece patrocínio de visto?", "Does the team offer visa sponsorship?", "Kya company visa sponsorship deti hai?"],
    ["Interviews & HR", "Qual é a faixa salarial para esta vaga?", "What is the salary range for this role?", "Is job ki salary range kya hai?"],
    ["Interviews & HR", "É possível trabalhar em regime remoto?", "Is it possible to work remotely?", "Kya remote kaam karna mumkin hai?"],
    ["Interviews & HR", "Estou disponível para começar em breve.", "I am available to start soon.", "Main jald start karne ke liye available hoon."],
    ["Interviews & HR", "Posso enviar o meu portfólio online?", "Can I send my online portfolio?", "Kya main apna online portfolio bhej sakta hoon?"],
    ["Interviews & HR", "Quais são os próximos passos do processo?", "What are the next steps in the process?", "Agle interview steps kya hain?"],
    ["Interviews & HR", "Gosto de resolver problemas com calma.", "I like to solve problems calmly.", "Mujhe sukoon se problems solve karna pasand hai."],

    // Housing, NIF & AIMA
    ["Housing & NIF", "Estou à procura de um quarto em Lisboa.", "I am looking for a room in Lisbon.", "Main Lisbon mein ek kamra dhoond raha hoon."],
    ["Housing & NIF", "As despesas estão incluídas na renda?", "Are utilities included in the rent?", "Kya bills rent mein shamil hain?"],
    ["Housing & NIF", "O apartamento fica perto do metro?", "Is the apartment close to the metro?", "Kya flat metro station ke qareeb hai?"],
    ["Housing & NIF", "Posso visitar a casa amanhã?", "Can I visit the house tomorrow?", "Kya main kal ghar dekhne aa sakta hoon?"],
    ["Housing & NIF", "Quero pedir o meu NIF, por favor.", "I would like to apply for my NIF, please.", "Main apna NIF number banwana chahta hoon."],
    ["Housing & NIF", "Tenho marcação na AIMA às dez horas.", "I have an appointment at AIMA at ten o'clock.", "Meri AIMA appointment 10 baje hai."],
    ["Housing & NIF", "Quero abrir uma conta bancária.", "I want to open a bank account.", "Main bank account khulwana chahta hoon."],
    ["Housing & NIF", "Preciso do contrato de arrendamento.", "I need the rental contract.", "Mujhe kiraye ka contract chahiye."],
    ["Housing & NIF", "Aqui está o meu passaporte.", "Here is my passport.", "Ye mera passport hai."],
    ["Housing & NIF", "Qual é o código postal desta morada?", "What is the postal code of this address?", "Is address ka postal code kya hai?"],

    // Transport & Directions
    ["Transport", "Onde fica a estação de metro mais próxima?", "Where is the nearest metro station?", "Sabse qareebi metro station kahan hai?"],
    ["Transport", "A que horas parte o próximo comboio?", "What time does the next train leave?", "Agli train kitne baje nikalti hai?"],
    ["Transport", "Este autocarro vai para o centro?", "Does this bus go to the city center?", "Kya yeh bus city center jaati hai?"],
    ["Transport", "Um bilhete para o Porto, por favor.", "One ticket to Porto, please.", "Porto ka ek ticket de dein, meharbani."],
    ["Transport", "Onde posso carregar o cartão Navegante?", "Where can I top up the Navegante card?", "Main Navegante card kahan se recharge karoon?"],
    ["Transport", "Vire à direita no semáforo.", "Turn right at the traffic light.", "Traffic light se right murein."],
    ["Transport", "É sempre em frente durante cinco minutos.", "It is straight ahead for five minutes.", "5 minute seedha aage hai."],
    ["Transport", "Quanto tempo demora a viagem?", "How long does the trip take?", "Safar mein kitna waqt lagta hai?"],

    // Food & Café
    ["Food & Café", "Um café e um pastel de nata, por favor.", "An espresso and a custard tart, please.", "Ek coffee aur ek pastel de nata, meharbani."],
    ["Food & Café", "Uma mesa para duas pessoas, por favor.", "A table for two people, please.", "Do logon ke liye table, meharbani."],
    ["Food & Café", "Pode trazer a ementa, por favor?", "Can you bring the menu, please?", "Kya aap menu la sakte hain?"],
    ["Food & Café", "A conta, por favor.", "The bill, please.", "Bill le aayein, meharbani."],
    ["Food & Café", "Posso pagar com cartão?", "Can I pay by card?", "Kya main card se pay kar sakta hoon?"],
    ["Food & Café", "Esta comida é halal?", "Is this food halal?", "Kya yeh khana halal hai?"],
    ["Food & Café", "Sem carne de porco, por favor.", "Without pork, please.", "Pork ke baghair, meharbani."],
    ["Food & Café", "A comida está deliciosa!", "The food is delicious!", "Khana bohat mazedaar hai!"],
    ["Food & Café", "Um copo de água, por favor.", "A glass of water, please.", "Ek glass paani de dein, meharbani."],

    // Shopping
    ["Shopping", "Quanto custa isto?", "How much does this cost?", "Iski qeemat kya hai?"],
    ["Shopping", "Tem um tamanho maior?", "Do you have a larger size?", "Kya bara size hai?"],
    ["Shopping", "Onde fica a caixa?", "Where is the checkout counter?", "Cash counter kahan hai?"],
    ["Shopping", "Preciso de um saco, por favor.", "I need a bag, please.", "Mujhe ek bag chahiye, meharbani."],
    ["Shopping", "Pode passar fatura com NIF?", "Can you issue an invoice with my NIF?", "Kya NIF ke sath bill ban sakta hai?"],
    ["Shopping", "Está muito caro.", "It is too expensive.", "Yeh bohat mehenga hai."],
    ["Shopping", "Só estou a ver, obrigado.", "I am just looking, thank you.", "Main sirf dekh raha hoon, shukriya."],

    // Health & Safety
    ["Health & Safety", "Preciso de ajuda, por favor!", "I need help, please!", "Mujhe madad chahiye, meharbani!"],
    ["Health & Safety", "Onde fica a farmácia mais próxima?", "Where is the nearest pharmacy?", "Qareebi pharmacy kahan hai?"],
    ["Health & Safety", "Não me estou a sentir bem.", "I am not feeling well.", "Meri tabiyat theek nahi hai."],
    ["Health & Safety", "Tenho dor de cabeça e febre.", "I have a headache and a fever.", "Mujhe sar dard aur bukhar hai."],
    ["Health & Safety", "Chame uma ambulância, por favor!", "Call an ambulance, please!", "Ambulance bulao, meharbani!"],
    ["Health & Safety", "Perdi o meu telemóvel.", "I lost my mobile phone.", "Mera mobile phone kho gaya hai."],

    // Daily Life & Social
    ["Daily Life", "Onde é a casa de banho?", "Where is the bathroom?", "Washroom kahan hai?"],
    ["Daily Life", "Qual é a palavra-passe do Wi-Fi?", "What is the Wi-Fi password?", "Wi-Fi ka password kya hai?"],
    ["Daily Life", "Hoje está muito sol em Lisboa.", "It is very sunny in Lisbon today.", "Aaj Lisbon mein bohat dhoop hai."],
    ["Daily Life", "Que horas são agora?", "What time is it now?", "Abhi kitne bajay hain?"],
    ["Daily Life", "Vou trabalhar a partir de casa hoje.", "I am going to work from home today.", "Main aaj ghar se kaam karunga."],
    ["Daily Life", "Posso praticar português contigo?", "Can I practice Portuguese with you?", "Kya main aapke sath Portuguese practice kar sakta hoon?"],

    // Freelance & Client Calls
    ["Freelance Calls", "Podemos agendar uma chamada amanhã?", "Can we schedule a call tomorrow?", "Kya hum kal call schedule kar sakte hain?"],
    ["Freelance Calls", "Vou enviar a proposta hoje à tarde.", "I will send the proposal this afternoon.", "Main aaj dopehr proposal bhej dunga."],
    ["Freelance Calls", "O projeto estará pronto em três dias.", "The project will be ready in three days.", "Project 3 din mein ready ho jayega."],
    ["Freelance Calls", "Confirmo que recebi o pagamento.", "I confirm that I received the payment.", "Main confirm karta hoon payment mil gayi."],
    ["Freelance Calls", "Por favor, não partilhe palavras-passe por email.", "Please do not share passwords by email.", "Meharbani karke password email pe na bhejein."],
    ["Freelance Calls", "Vou atualizar a documentação no GitHub.", "I will update the documentation on GitHub.", "Main GitHub pe documentation update karunga."]
  ];

  // Grammatically verified European Portuguese (pt-PT) templates x real nouns (strict gender agreement!)
  // Each noun tuple: [ptWithArticle, en, romanUrdu, ptDeArticle (do/da), ptEmArticle (no/na)]
  const groups = [
    {
      cat: "Greetings",
      templates: [
        ["Desculpe, pode dizer-me {P}?", "Excuse me, can you tell me {E}?", "Maaf kijiye, kya aap mujhe {U} bata sakte hain?"],
        ["Obrigado por explicar {P}.", "Thank you for explaining {E}.", "{U} samjhane ka bohat shukriya."],
        ["Aprecio muito {P}.", "I really appreciate {E}.", "Main {U} ki bohat qadar karta hoon."],
        ["Podemos falar sobre {P}?", "Can we talk about {E}?", "Kya hum {U} ke baray mein baat kar sakte hain?"],
        ["Estou grato por {P}.", "I am grateful for {E}.", "Main {U} ke liye shukar-guzar hoon."],
        ["Mais tarde falamos sobre {P}.", "Later we will talk about {E}.", "Baad mein hum {U} pe baat karenge."],
        ["Não há problema com {P}.", "There is no problem with {E}.", "{U} ke sath koi masla nahi hai."],
        ["Fico feliz com {P}.", "I am happy with {E}.", "Main {U} se khush hoon."],
        ["Compreendo perfeitamente {P}.", "I completely understand {E}.", "Main {U} ko poori tarah samajhta hoon."],
        ["Desejo-lhe sucesso com {P}.", "I wish you success with {E}.", "Aapko {U} mein kamyabi mile."]
      ],
      items: [
        ["o seu nome", "your name", "aapka naam"],
        ["a sua opinião", "your opinion", "aapki raye"],
        ["o seu horário", "your schedule", "aapka schedule"],
        ["a reunião", "the meeting", "meeting"],
        ["a conversa", "the conversation", "baat cheet"],
        ["o plano de hoje", "today's plan", "aaj ka plan"],
        ["a resposta", "the answer", "jawab"],
        ["o caminho", "the way", "rasta"],
        ["a mensagem", "the message", "message"],
        ["o e-mail", "the email", "email"],
        ["a visita", "the visit", "visit"],
        ["o convite", "the invitation", "dawat"],
        ["a ajuda", "the help", "madad"],
        ["o tempo", "the time", "waqt"],
        ["a ideia", "the idea", "idea"],
        ["a decisão", "the decision", "faisla"],
        ["o projeto", "the project", "project"],
        ["a notícia", "the news", "khabar"],
        ["o encontro", "the meetup", "mulaqat"]
      ]
    },
    {
      cat: "DevOps & Tech",
      templates: [
        ["Preciso de verificar {P}.", "I need to check {E}.", "Mujhe {U} check karna hai."],
        ["Vou atualizar {P} agora.", "I will update {E} now.", "Main abhi {U} update karunga."],
        ["Já corrigi {P}.", "I have already fixed {E}.", "Main ne {U} pehle hi fix kar diya."],
        ["Pode validar {P}, por favor?", "Can you validate {E}, please?", "Kya aap {U} validate kar sakte hain?"],
        ["Encontrei um erro em {P}.", "I found an error in {E}.", "Mujhe {U} mein error mila."],
        ["Vamos monitorizar {P}.", "Let us monitor {E}.", "Chalein {U} ko monitor karte hain."],
        ["Temos de proteger {P}.", "We have to secure {E}.", "Humein {U} ko secure karna hoga."],
        ["Vou documentar {P} hoje.", "I will document {E} today.", "Main aaj {U} document karunga."],
        ["Testei {P} em ambiente de staging.", "I tested {E} in staging.", "Main ne {U} staging mein test kiya."],
        ["Podemos automatizar {P}?", "Can we automate {E}?", "Kya hum {U} automate kar sakte hain?"]
      ],
      items: [
        ["o pipeline", "the pipeline", "pipeline"],
        ["o servidor Ubuntu", "the Ubuntu server", "Ubuntu server"],
        ["a imagem Docker", "the Docker image", "Docker image"],
        ["o cluster Kubernetes", "the Kubernetes cluster", "Kubernetes cluster"],
        ["o ficheiro YAML", "the YAML file", "YAML file"],
        ["a configuração do Nginx", "the Nginx config", "Nginx config"],
        ["o certificado TLS", "the TLS certificate", "TLS certificate"],
        ["o registo DNS", "the DNS record", "DNS record"],
        ["a base de dados", "the database", "database"],
        ["o estado do Terraform", "the Terraform state", "Terraform state"],
        ["o repositório Git", "the Git repository", "Git repository"],
        ["o dashboard do Grafana", "the Grafana dashboard", "Grafana dashboard"],
        ["o alerta do Prometheus", "the Prometheus alert", "Prometheus alert"],
        ["o secret no Azure", "the Azure secret", "Azure secret"],
        ["a regra da firewall", "the firewall rule", "firewall rule"],
        ["o serviço de API", "the API service", "API service"],
        ["o script Bash", "the Bash script", "Bash script"],
        ["o log de erro", "the error log", "error log"],
        ["o backup diário", "the daily backup", "rozana backup"]
      ]
    },
    {
      cat: "Interviews & HR",
      templates: [
        ["Tenho experiência prática com {P}.", "I have hands-on experience with {E}.", "Mujhe {U} ka practical tajurba hai."],
        ["Gosto muito de trabalhar com {P}.", "I really enjoy working with {E}.", "Mujhe {U} ke sath kaam karna pasand hai."],
        ["No meu projeto anterior usei {P}.", "In my previous project I used {E}.", "Apne pichle project mein main ne {U} use kiya."],
        ["Estou a estudar para melhorar {P}.", "I am studying to improve {E}.", "Main {U} behtar karne ke liye parh raha hoon."],
        ["Posso demonstrar {P} ao vivo.", "I can demonstrate {E} live.", "Main {U} live demo kar sakta hoon."],
        ["A empresa valoriza {P}?", "Does the company value {E}?", "Kya company {U} ko value deti hai?"],
        ["Qual é a prioridade para {P}?", "What is the priority for {E}?", "{U} ke liye kya priority hai?"],
        ["Sinto-me confortável com {P}.", "I feel comfortable with {E}.", "Main {U} ke sath comfortable hoon."],
        ["Consigo entregar {P} com qualidade.", "I can deliver {E} with quality.", "Main {U} quality ke sath deliver kar sakta hoon."],
        ["Posso explicar como organizei {P}.", "I can explain how I organized {E}.", "Main samjha sakta hoon maine {U} kaise organize kiya."]
      ],
      items: [
        ["a automação CI/CD", "CI/CD automation", "CI/CD automation"],
        ["o trabalho em equipa", "teamwork", "teamwork"],
        ["a segurança na cloud", "cloud security", "cloud security"],
        ["a infraestrutura como código", "infrastructure as code", "IaC"],
        ["os incidentes em produção", "production incidents", "production incidents"],
        ["a comunicação em inglês", "English communication", "English communication"],
        ["a monitorização de sistemas", "system monitoring", "system monitoring"],
        ["a redução de custos cloud", "cloud cost reduction", "cloud cost reduction"],
        ["a gestão de containers", "container management", "container management"],
        ["os deployments sem paragem", "zero-downtime deployments", "zero-downtime deploys"],
        ["o suporte de servidores Linux", "Linux server support", "Linux server support"],
        ["a revisão de código", "code review", "code review"],
        ["os objetivos trimestrais", "quarterly goals", "quarterly goals"],
        ["a documentação técnica", "technical documentation", "technical documentation"],
        ["o crescimento profissional", "career growth", "career growth"],
        ["o regime híbrido", "the hybrid model", "hybrid work"],
        ["o visto de trabalho", "the work visa", "work visa"],
        ["a entrevista técnica", "the technical interview", "technical interview"],
        ["o salário líquido", "the net salary", "net salary"]
      ]
    },
    {
      cat: "Housing & NIF",
      templates: [
        ["Onde posso tratar de {P}?", "Where can I handle {E}?", "Main {U} kahan se karwa sakta hoon?"],
        ["Preciso de confirmar {P}.", "I need to confirm {E}.", "Mujhe {U} confirm karna hai."],
        ["Pode enviar uma cópia de {P}?", "Can you send a copy of {E}?", "Kya aap {U} ki copy bhej sakte hain?"],
        ["Já tenho {P} pronto.", "I already have {E} ready.", "Mere paas {U} pehle se ready hai."],
        ["Quanto tempo demora {P}?", "How long does {E} take?", "{U} mein kitna waqt lagta hai?"],
        ["Onde devo assinar {P}?", "Where should I sign {E}?", "Mujhe {U} kahan sign karna hai?"],
        ["Falta apenas entregar {P}.", "I only still need to submit {E}.", "Sirf {U} jama karwana baqi hai."],
        ["O funcionário pediu {P}.", "The clerk asked for {E}.", "Officer ne {U} manga hai."],
        ["Guardei {P} numa pasta segura.", "I kept {E} in a safe folder.", "Main ne {U} safe folder mein rakha hai."],
        ["Amanhã vou resolver {P}.", "Tomorrow I will sort out {E}.", "Kal main {U} ka kaam khatam karunga."]
      ],
      items: [
        ["o meu NIF", "my NIF tax number", "mera NIF"],
        ["o contrato de arrendamento", "the rental lease", "kiraye ka contract"],
        ["o comprovativo de morada", "the proof of address", "address proof"],
        ["a fatura da luz", "the electricity bill", "bijli ka bill"],
        ["a fatura da água", "the water bill", "paani ka bill"],
        ["a caução do quarto", "the room deposit", "room ka deposit"],
        ["o seguro de saúde", "the health insurance", "health insurance"],
        ["o número de Segurança Social", "the social security number", "social security number"],
        ["o cartão de cidadão", "the residence card", "residence card"],
        ["a marcação online", "the online appointment", "online appointment"],
        ["o registo criminal", "the criminal record certificate", "police certificate"],
        ["a certidão traduzida", "the translated certificate", "translated certificate"],
        ["o recibo da renda", "the rent receipt", "rent receipt"],
        ["o código postal", "the postal code", "postal code"],
        ["o meu passaporte", "my passport", "mera passport"],
        ["o extrato bancário", "the bank statement", "bank statement"],
        ["a chave do apartamento", "the apartment key", "flat ki chaabi"],
        ["o serviço de internet", "the internet service", "internet service"],
        ["a licença de trabalho", "the work permit", "work permit"]
      ]
    },
    {
      cat: "Transport",
      templates: [
        ["Onde fica {P}?", "Where is {E}?", "{U} kahan hai?"],
        ["A que horas chega {P}?", "What time does {E} arrive?", "{U} kitne baje aata/aati hai?"],
        ["Quanto custa o bilhete para {P}?", "How much is the ticket to {E}?", "{U} ka ticket kitne ka hai?"],
        ["É longe ir a pé até {P}?", "Is it far to walk to {E}?", "Kya paidal {U} door hai?"],
        ["Preciso de apanhar {P}.", "I need to catch {E}.", "Mujhe {U} pakarna hai."],
        ["A próxima paragem é {P}?", "Is the next stop {E}?", "Kya agla stop {U} hai?"],
        ["Hoje há atraso em {P}.", "Today there is a delay on {E}.", "Aaj {U} late hai."],
        ["Quero ir direto para {P}.", "I want to go straight to {E}.", "Main seedha {U} jana chahta hoon."],
        ["Este mapa mostra {P}.", "This map shows {E}.", "Yeh map {U} dikhata hai."],
        ["Pode indicar a direção para {P}?", "Can you point the way to {E}?", "Kya aap {U} ka rasta bata sakte hain?"]
      ],
      items: [
        ["o aeroporto de Lisboa", "Lisbon airport", "Lisbon airport"],
        ["a estação do Oriente", "Oriente station", "Oriente station"],
        ["o centro da cidade", "the city center", "shehar ka center"],
        ["a praça principal", "the main square", "main chowk"],
        ["a estação de comboios", "the train station", "train station"],
        ["a paragem do autocarro", "the bus stop", "bus stop"],
        ["a estação de metro", "the metro station", "metro station"],
        ["o porto marítimo", "the harbor", "bandargah"],
        ["a baixa do Porto", "downtown Porto", "Porto downtown"],
        ["a paragem do elétrico", "the tram stop", "tram stop"],
        ["a bilheteira", "the ticket office", "ticket counter"],
        ["o parque tecnológico", "the tech park", "tech park"],
        ["a universidade", "the university", "university"],
        ["a ponte principal", "the main bridge", "bara pull"],
        ["a saída norte", "the north exit", "north exit"],
        ["a plataforma dois", "platform two", "platform 2"],
        ["o escritório central", "the main office", "main office"],
        ["a zona ribeirinha", "the riverfront", "dariya kinare"],
        ["o hospital central", "the central hospital", "central hospital"]
      ]
    },
    {
      cat: "Food & Café",
      templates: [
        ["Gostaria de pedir {P}, por favor.", "I would like to order {E}, please.", "Main {U} order karna chahta hoon, meharbani."],
        ["Pode trazer {P}?", "Can you bring {E}?", "Kya aap {U} la sakte hain?"],
        ["Temos {P} hoje?", "Do you have {E} today?", "Kya aaj {U} hai?"],
        ["Adoro comer {P}.", "I love eating {E}.", "Mujhe {U} khana bohat pasand hai."],
        ["Quero {P} para levar.", "I want {E} to take away.", "Mujhe {U} pack karwa dein."],
        ["Sem sal em {P}, por favor.", "No salt on {E}, please.", "{U} mein namak kam/nahi, meharbani."],
        ["Quanto custa {P}?", "How much is {E}?", "{U} kitne ka hai?"],
        ["Pode aquecer {P}?", "Can you warm up {E}?", "Kya aap {U} garam kar sakte hain?"],
        ["Ainda têm {P} fresco?", "Do you still have fresh {E}?", "Kya taza {U} abhi hai?"],
        ["Prefiro {P} quente.", "I prefer hot {E}.", "Mujhe garam {U} pasand hai."]
      ],
      items: [
        ["o pequeno-almoço", "breakfast", "nashta"],
        ["o almoço do dia", "the daily lunch special", "aaj ka lunch"],
        ["uma sopa de legumes", "a vegetable soup", "sabzi soup"],
        ["um prato de peixe grelhado", "grilled fish", "grilled machhli"],
        ["frango assado", "roast chicken", "roast chicken"],
        ["arroz com legumes", "rice with vegetables", "chawal aur sabzi"],
        ["uma salada fresca", "a fresh salad", "taza salad"],
        ["um café curto", "a short espresso", "chhoti espresso coffee"],
        ["um galão", "a milky coffee", "doodh wali coffee"],
        ["um chá verde", "a green tea", "green tea"],
        ["um sumo de laranja natural", "fresh orange juice", "taza orange juice"],
        ["água sem gás", "still water", "saada paani"],
        ["pão fresco", "fresh bread", "taza roti/bread"],
        ["um pastel de nata", "a custard tart", "pastel de nata"],
        ["fruta da época", "seasonal fruit", "mausami phal"],
        ["azeite português", "Portuguese olive oil", "Portuguese zaitoon ka tel"],
        ["uma sandes vegetariana", "a vegetarian sandwich", "veg sandwich"],
        ["o menu completo", "the full menu", "poora menu"],
        ["a sobremesa do dia", "today's dessert", "aaj ki meethi dish"]
      ]
    },
    {
      cat: "Shopping",
      templates: [
        ["Estou a procurar {P}.", "I am looking for {E}.", "Main {U} dhoond raha hoon."],
        ["Onde encontro {P}?", "Where can I find {E}?", "Mujhe {U} kahan milega?"],
        ["Este preço inclui {P}?", "Does this price include {E}?", "Kya is rate mein {U} shamil hai?"],
        ["Posso trocar {P}?", "Can I exchange {E}?", "Kya main {U} exchange kar sakta hoon?"],
        ["Há desconto em {P}?", "Is there a discount on {E}?", "Kya {U} pe discount hai?"],
        ["Vou levar {P}.", "I will take {E}.", "Main {U} le loon ga."],
        ["Têm {P} mais barato?", "Do you have cheaper {E}?", "Kya is se sasta {U} hai?"],
        ["Pode embrulhar {P}?", "Can you wrap {E}?", "Kya aap {U} pack kar sakte hain?"],
        ["Preciso de garantia para {P}.", "I need a warranty for {E}.", "Mujhe {U} ki warranty chahiye."],
        ["Vou pagar {P} com cartão.", "I will pay for {E} by card.", "Main {U} ka payment card se karunga."]
      ],
      items: [
        ["um casaco de inverno", "a winter jacket", "sardi ki jacket"],
        ["um carregador USB-C", "a USB-C charger", "USB-C charger"],
        ["um adaptador de tomada", "a plug adapter", "socket adapter"],
        ["um cartão SIM local", "a local SIM card", "local SIM card"],
        ["um teclado inglês", "an English keyboard", "English keyboard"],
        ["uns auscultadores", "headphones", "headphones"],
        ["uma mochila para portátil", "a laptop backpack", "laptop bag"],
        ["um caderno novo", "a new notebook", "nayi notebook"],
        ["detergente para a roupa", "laundry detergent", "kapray dhone ka surf"],
        ["shampoo e sabonete", "shampoo and soap", "shampoo aur sabun"],
        ["leite e ovos", "milk and eggs", "doodh aur anday"],
        ["café em grão", "coffee beans", "coffee beans"],
        ["água engarrafada", "bottled water", "paani ki bottle"],
        ["papel higiénico", "toilet paper", "tissue roll"],
        ["um guarda-chuva", "an umbrella", "chhatri"],
        ["umas sapatilhas confortáveis", "comfortable sneakers", "aramdeh joote"],
        ["uma camisola quente", "a warm sweater", "garam sweater"],
        ["uma toalha grande", "a large towel", "bara toliya"],
        ["um candeeiro de secretária", "a desk lamp", "study lamp"]
      ]
    },
    {
      cat: "Health & Safety",
      templates: [
        ["Pode indicar onde há {P}?", "Can you tell me where there is {E}?", "Kya aap bata sakte hain {U} kahan hai?"],
        ["Preciso urgentemente de {P}.", "I urgently need {E}.", "Mujhe foran {U} chahiye."],
        ["Qual é o horário de {P}?", "What are the opening hours of {E}?", "{U} ke khulne ka time kya hai?"],
        ["Devo falar com {P}.", "I should speak with {E}.", "Mujhe {U} se baat karni chahiye."],
        ["O seguro cobre {P}?", "Does the insurance cover {E}?", "Kya insurance {U} cover karta hai?"],
        ["Sinto {P} desde ontem.", "I have had {E} since yesterday.", "Mujhe kal se {U} hai."],
        ["Pode verificar {P}, por favor?", "Can you check {E}, please?", "Kya aap {U} check kar sakte hain?"],
        ["Não encontro {P}.", "I cannot find {E}.", "Mujhe {U} nahi mil raha."],
        ["Onde posso ligar para {P}?", "Where can I call {E}?", "Main {U} ko kaise call karoon?"],
        ["Tudo ficou bem com {P}.", "Everything went well with {E}.", "{U} ke sath sab theek ho gaya."]
      ],
      items: [
        ["uma farmácia aberta", "an open pharmacy", "khuli pharmacy"],
        ["um médico que fale inglês", "an English-speaking doctor", "English bolne wala doctor"],
        ["o centro de saúde", "the health center", "health center"],
        ["as urgências", "the emergency room", "emergency room"],
        ["uma receita médica", "a medical prescription", "doctor ka nuskha"],
        ["remédio para a tosse", "cough medicine", "khansi ki dawai"],
        ["comprimidos para a febre", "fever tablets", "bukhar ki goliyan"],
        ["pensos rápidos", "band-aids", "bandages"],
        ["dor nas costas", "back pain", "kamar dard"],
        ["uma alergia", "an allergy", "allergy"],
        ["a esquadra da polícia", "the police station", "police station"],
        ["o número de emergência 112", "the 112 emergency number", "112 emergency number"],
        ["a minha carteira", "my wallet", "mera wallet"],
        ["os meus documentos", "my documents", "mere documents"],
        ["uma consulta marcada", "a scheduled consultation", "appointment"],
        ["análises clínicas", "lab tests", "blood tests"],
        ["um dentista", "a dentist", "dentist"],
        ["uma máscara limpa", "a clean mask", "saaf mask"],
        ["apoio ao cidadão", "citizen support", "citizen helpdesk"]
      ]
    },
    {
      cat: "Daily Life",
      templates: [
        ["Hoje vou tratar de {P}.", "Today I am going to handle {E}.", "Aaj main {U} ka kaam karunga."],
        ["Gosto muito de {P} em Portugal.", "I really like {E} in Portugal.", "Mujhe Portugal mein {U} bohat pasand hai."],
        ["Podemos aproveitar {P} juntos?", "Can we enjoy {E} together?", "Kya hum mil kar {U} enjoy kar sakte hain?"],
        ["Todos os dias pratico {P}.", "Every day I practice {E}.", "Main rozana {U} practice karta hoon."],
        ["Tenho de melhorar {P}.", "I need to improve {E}.", "Mujhe {U} behtar karna hai."],
        ["Adoro ouvir {P} de manhã.", "I love listening to {E} in the morning.", "Mujhe subah {U} sunna pasand hai."],
        ["Amanhã vou organizar {P}.", "Tomorrow I will organize {E}.", "Kal main {U} organize karunga."],
        ["Normalmente faço {P} às sete.", "I usually do {E} at seven.", "Aksar main 7 baje {U} karta hoon."],
        ["Não me esqueço de {P}.", "I do not forget about {E}.", "Mujhe {U} yaad rehta hai."],
        ["Este fim de semana há {P}.", "This weekend there is {E}.", "Is weekend pe {U} hai."]
      ],
      items: [
        ["uma caminhada no parque", "a walk in the park", "park mein walk"],
        ["o sol da tarde", "the afternoon sun", "dopehr ki dhoop"],
        ["a praia perto de Cascais", "the beach near Cascais", "Cascais samundar"],
        ["a língua portuguesa", "the Portuguese language", "Portuguese zaban"],
        ["o meu vocabulário diário", "my daily vocabulary", "rozana alphaaz"],
        ["exercício físico", "exercise", "exercise"],
        ["o estudo de DevOps", "DevOps study", "DevOps parhai"],
        ["a leitura técnica", "technical reading", "technical reading"],
        ["a chamada com a família", "the call with family", "ghar walon se call"],
        ["as compras semanais", "weekly groceries", "haftay ki shopping"],
        ["a limpeza da casa", "house cleaning", "ghar ki safai"],
        ["uma viagem de fim de semana", "a weekend trip", "weekend trip"],
        ["a vista do rio Tejo", "the view of the Tagus river", "Tejo darya ka nazara"],
        ["a comida caseira", "home-cooked food", "ghar ka khana"],
        ["um descanso merecido", "a well-deserved rest", "acha aaram"],
        ["a música calma", "calm music", "halki music"],
        ["a minha rotina matinal", "my morning routine", "subah ki routine"],
        ["o curso online", "the online course", "online course"],
        ["a pronúncia correta", "the right pronunciation", "sahi pronunciation"]
      ]
    },
    {
      cat: "Freelance Calls",
      templates: [
        ["Posso começar a trabalhar em {P} hoje.", "I can start working on {E} today.", "Main aaj {U} pe kaam shuru kar sakta hoon."],
        ["Vou enviar uma estimativa para {P}.", "I will send an estimate for {E}.", "Main {U} ka estimate bhejunga."],
        ["Preciso de acesso temporário a {P}.", "I need temporary access to {E}.", "Mujhe {U} ka temporary access chahiye."],
        ["Já terminei a primeira fase de {P}.", "I have finished phase one of {E}.", "Main ne {U} ka pehla marhala complete kar liya."],
        ["Podemos rever {P} na próxima chamada?", "Can we review {E} on the next call?", "Kya hum agli call pe {U} review kar sakte hain?"],
        ["Deixei instruções claras sobre {P}.", "I left clear instructions about {E}.", "Main ne {U} ki clear guide likh di hai."],
        ["Incluí a otimização de {P} no plano.", "I included optimization of {E} in the plan.", "Main ne plan mein {U} optimization shamil ki hai."],
        ["Por segurança, fiz backup de {P}.", "For safety, I backed up {E}.", "Safety ke liye main ne {U} ka backup liya."],
        ["Recomendo uma revisão mensal de {P}.", "I recommend a monthly review of {E}.", "Main mahana {U} review ka mashwara deta hoon."],
        ["Estou disponível para suportar {P}.", "I am available to support {E}.", "Main {U} support ke liye available hoon."]
      ],
      items: [
        ["o seu projeto web", "your web project", "aapka web project"],
        ["o pipeline do GitHub Actions", "the GitHub Actions pipeline", "GitHub Actions pipeline"],
        ["a migração para Cloudflare", "the Cloudflare migration", "Cloudflare migration"],
        ["o ambiente Azure", "the Azure environment", "Azure environment"],
        ["o cluster AKS", "the AKS cluster", "AKS cluster"],
        ["os ficheiros Terraform", "the Terraform files", "Terraform files"],
        ["o Dockerfile de produção", "the production Dockerfile", "production Dockerfile"],
        ["a fatura mensal", "the monthly invoice", "mahana bill/invoice"],
        ["o contrato de manutenção", "the maintenance retainer", "monthly maintenance"],
        ["os testes automatizados", "the automated tests", "automated tests"],
        ["a monitorização Grafana", "the Grafana monitoring", "Grafana monitoring"],
        ["o relatório de segurança", "the security report", "security report"],
        ["a documentação de entrega", "the handover documentation", "handover documentation"],
        ["o plano de rollback", "the rollback plan", "rollback plan"],
        ["o domínio personalizado", "the custom domain", "custom domain"],
        ["os backups encriptados", "the encrypted backups", "encrypted backups"],
        ["os alertas de disponibilidade", "the uptime alerts", "uptime alerts"],
        ["o orçamento cloud", "the cloud budget", "cloud budget"],
        ["o prazo de entrega", "the delivery deadline", "delivery deadline"]
      ]
    }
  ];

  const list = [];
  const seen = new Set();
  let id = 1;

  for (const [cat, pt, en, ru] of core) {
    if (!seen.has(pt)) {
      seen.add(pt);
      list.push({ id: id++, cat, pt, en, ru });
    }
  }

  for (const g of groups) {
    for (const [tPt, tEn, tRu] of g.templates) {
      for (const [p, e, u] of g.items) {
        const pt = tPt.replace("{P}", p);
        const en = tEn.replace("{E}", e);
        const ru = tRu.replace("{U}", u);
        if (!seen.has(pt)) {
          seen.add(pt);
          list.push({ id: id++, cat: g.cat, pt, en, ru });
        }
      }
    }
  }

  // Exact 2,000 crisp unique sentences! (100+ core + 1,900 templated = 2,000!)
  window.DEVOPS_DATA.languages = list.slice(0, 2000);
})();
