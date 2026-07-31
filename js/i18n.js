/* AIVX — MLFF Técnico — i18n PT / EN / ES */
(function () {
  'use strict';

  /* ── helpers ── */
  function set(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }
  function setText(id, txt) {
    var el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  /* ── translations ── */
  var TRANSLATIONS = {

    /* ══════════════ PORTUGUÊS ══════════════ */
    pt: {
      /* s-hero */
      hero_sub:        'Arquitetura aberta. Identificação precisa. Receita protegida.',
      hero_stat1_val:  'LIDAR 360°',
      hero_stat1_lbl:  'ID único por veículo',
      hero_stat2_val:  'API-First',
      hero_stat2_lbl:  'Multi-vendor nativo',
      hero_stat3_val:  'Redundância',
      hero_stat3_lbl:  'Ativa a 300m',

      /* s-about */
      about_label:    'Quem Somos',
      about_title:    'Inteligência tecnológica para <span class="hl-p">operações críticas</span>',
      about_desc:     'A AIVX é uma empresa focada em tecnologia e inovação, desenvolvendo soluções inteligentes que impulsionam eficiência e transformação digital — com foco em rodovias, mobilidade urbana e infraestrutura de alto impacto.',
      about_pill1:    'Rodovias',
      about_pill2:    'ITS',
      about_pill3:    'CFTV',
      about_pill4:    'Free Flow',
      about_pill5:    'Mobilidade Urbana',
      about_pill6:    'Infraestrutura',
      about_sc1_val:  'ITS',
      about_sc1_lbl:  'Sistemas Inteligentes de Transporte — nosso DNA',
      about_sc2_val:  'API-First',
      about_sc2_lbl:  'Arquitetura aberta — integra qualquer tecnologia',
      about_sc3_val:  'Zero Lock-in',
      about_sc3_lbl:  'Independência de fabricante por design',

      /* s-ff */
      ff_label:       'Multi Lane Free Flow',
      ff_title:       'Cobrança contínua, <span class="hl-g">sem barreiras físicas</span>',
      ff_desc:        'O sistema de Free Flow representa a transição tecnológica das rodovias brasileiras para um modelo de cobrança sem barreiras físicas. O foco não é apenas instalar pórticos, mas digitalizar a malha rodoviária.',
      ff_tb1_title:   'Justiça Tarifária',
      ff_tb1_desc:    'O usuário paga apenas pelo trecho percorrido, eliminando a tarifa fixa que penaliza percursos curtos entre praças.',
      ff_tb2_title:   'Eficiência Logística',
      ff_tb2_desc:    'Redução do Custo Brasil: menor tempo de viagem e consumo de combustível de frotas sem "para e arranca".',
      ff_tb3_title:   'Marco Legal',
      ff_tb3_desc:    'Lei 14.157/2021 e Resolução ANTT nº 6.024/2024 tornam o Free Flow requisito em novos editais de concessão federal e estadual.',
      ff_th1:         'Característica',
      ff_th2:         'Praça Conv.',
      ff_th3:         'MLFF',
      ff_r1c1: 'Infraestrutura',      ff_r1c2: 'Cabines + barreiras',      ff_r1c3: 'Pórtico com sensores',
      ff_r2c1: 'Velocidade',          ff_r2c2: 'Redução obrigatória',      ff_r2c3: 'Velocidade de cruzeiro',
      ff_r3c1: 'Pagamento',           ff_r3c2: 'No ato na cabine',         ff_r3c3: 'TAG ou placa + app',
      ff_r4c1: 'Segurança',           ff_r4c2: 'Risco de colisões',        ff_r4c3: 'Fluxo contínuo',
      ff_r5c1: 'Capacidade',          ff_r5c2: 'Limitada por cabines',     ff_r5c3: 'Ilimitada (rodovia)',
      ff_r6c1: 'Impacto CO₂',         ff_r6c2: '↑ Para e arranca',         ff_r6c3: '↓ Emissões por km',

      /* s-portico */
      portico_note:       'Pórtico AIVX em operação — BR-070',
      portico_label:      'Estrutura Física',
      portico_title:      'O pórtico <span class="hl-t">AIVX</span> em campo',
      portico_desc:       'Estrutura metálica com sensores posicionados estrategicamente para cobertura total de faixas, sem ponto cego, com redundância integrada.',
      portico_ap1_title:  'Câmeras OCR na travessa',
      portico_ap1_desc:   'Leitura de placa frontal e traseira + identificação de marca, modelo e cor em todas as faixas simultaneamente.',
      portico_ap2_title:  'LIDAR no centro',
      portico_ap2_desc:   'Sensor de varredura 360° posicionado para cobertura total da pista. Atua como gatilho mestre de todos os demais sensores.',
      portico_ap3_title:  'Antenas RFID nas laterais',
      portico_ap3_desc:   'Identificação complementar via TAG eletrônica — cobertura de frotas com identificação ativa.',

      /* s-infra */
      infra_label:  'Infraestrutura',
      infra_title:  'Infraestrutura de <span class="hl-t">Rede e Energia</span>',
      infra_desc:   'Topologia completa da solução — da Sala Técnica ao Armário MLFF no pórtico, com redundância de fibra, distribuição de energia e lista de equipamentos.',

      /* s-lidar */
      lidar_label:  'Sensor 01 · Gatilho Principal',
      lidar_title:  'LIDAR <span class="hl-t">360°</span>',
      lidar_desc:   'O LIDAR cria um identificador único do veículo durante a travessia. Diferente de soluções que usam apenas timestamp, o sistema define pontos de gatilho inteligentes com base no percurso real do veículo.',

      /* s-ocr */
      ocr_label:    'Sensor 02 · Leitura de Placa',
      ocr_title:    'OCR <span class="hl-p">Frontal / Traseira</span>',
      ocr_desc:     'A VIDAR da Adaptive Recognition é uma câmera inteligente com duas lentes: uma para leitura de placas (OCR) e outra para identificação de marca, modelo e cor do veículo.',

      /* s-eixo */
      eixo_label:   'Sensor 03 · Classificação de Categoria',
      eixo_title:   'Câmera de <span class="hl-t">Eixo</span>',
      eixo_desc:    'Sistema compacto de reconhecimento e contagem de eixos com deep learning, projetado especificamente para pedágio Free Flow. Opera 24/7 com processamento embarcado.',

      /* s-rfid */
      rfid_label:   'Sensor 04 · Identificação TAG',
      rfid_title:   'Antenas <span class="hl-p">RFID / DSRC</span>',
      rfid_desc:    'Dispositivos que transmitem e recebem sinais de radiofrequência para leitura de TAGs veiculares. Identificação complementar ao OCR — garantindo cobertura máxima para frotas com TAG ativa.',

      /* s-proc */
      proc_label:   'Arquitetura de Processamento',
      proc_title:   'Edge <span class="hl-t">·</span> Core',
      proc_desc:    'Arquitetura Edge + Core garante operação contínua mesmo em falhas parciais. O sistema mantém criação de trânsitos localmente no pórtico e sincroniza com o servidor central quando a comunicação é restaurada.',

      /* s-dashboard */
      dash_label:   'Interface de Validação',
      dash_title:   'Interface de <span class="hl-t">Validação N2</span>',
      dash_desc:    'Todas as evidências de um trânsito em uma única tela — imagem de eixos, OCR, redundância, TAG e classificação. Validação com total rastreabilidade.',

      /* s-n3 */
      n3_label:     'Validação Final',
      n3_title:     'N3 <span class="hl-t">Trânsito Cobrável</span>',
      n3_desc:      'Camada final responsável pela consolidação dos trânsitos validados e integração com os sistemas de cobrança e OSAs — com rastreabilidade completa.',

      /* s-platform */
      plat_label:   'Arquitetura de Software',
      plat_title:   'Plataforma <span class="hl-p">aberta</span> e multi-vendor',
      plat_desc:    'O sistema é desenvolvido com arquitetura API-first, permitindo integração com diferentes fabricantes e tecnologias de mercado. Elimina dependência excessiva de fornecedores específicos e garante evolução contínua.',
      plat_c1_title: 'API-First',
      plat_c1_desc:  'Interface aberta para qualquer integração — OCR, LIDAR, antenas, sensores e back-office de qualquer fabricante.',
      plat_c2_title: 'Multi-vendor Nativo',
      plat_c2_desc:  'Integração com múltiplas marcas de equipamentos sem necessidade de adaptadores proprietários ou parcerias exclusivas.',
      plat_c3_title: 'Evolução Contínua',
      plat_c3_desc:  'Novos equipamentos e tecnologias de mercado integram via API sem substituição da plataforma central.',
      plat_c4_title: 'Independência de Fabricante',
      plat_c4_desc:  'Zero vendor lock-in por design — o cliente mantém liberdade de escolha de fornecedores em qualquer ponto do ciclo de vida.',
      plat_c5_title: 'Longevidade do Sistema',
      plat_c5_desc:  'Investimento protegido: o sistema evolui junto com o mercado sem necessidade de substituição completa a cada geração tecnológica.',
      plat_c6_title: 'Flexibilidade Contratual',
      plat_c6_desc:  'Facilidade de expansão, atualização e substituição de componentes — sem cláusulas de dependência técnica de fornecedor único.',

      /* s-redund */
      redund_label:  'Redundância Avançada',
      redund_title:  'Semi-pórtico <span class="hl-p">ativo</span> a 300m',
      redund_desc:   'O sistema redundante posicionado a 300 metros não serve apenas como contingência passiva — é um elemento ativo de conferência operacional e auditoria automática de performance.',

      /* s-intel */
      intel_label:   'Inteligência Operacional',
      intel_title:   'Aprendizado de <span class="hl-g">usuário recorrente</span>',
      intel_desc:    'O sistema armazena histórico de passagens de veículos recorrentes — reduzindo retrabalho operacional e aumentando a taxa de validação automática ao longo do tempo.',
      intel_tb1_title: 'Histórico por veículo',
      intel_tb1_desc:  'Armazena categoria, perfil dimensional, comportamento de passagem, padrão de OCR e consistência entre sensores ao longo do tempo.',
      intel_tb2_title: 'Validação automática acelerada',
      intel_tb2_desc:  'Veículo já conhecido com mesmo padrão operacional não passa por nova validação completa — validação automática mantida enquanto padrão for consistente.',
      intel_tb3_title: 'Alerta por divergência relevante',
      intel_tb3_desc:  'Apenas quando houver mudança expressiva de perfil, inconsistência entre sensores ou diferença significativa do histórico o trânsito é direcionado para nova análise.',
      intel_params_hdr: 'Parâmetros de aprendizado',
      intel_p1_key: 'Categoria',       intel_p1_sub: 'do veículo',
      intel_p2_key: 'Perfil',          intel_p2_sub: 'dimensional',
      intel_p3_key: 'Padrão OCR',      intel_p3_sub: 'de leitura',
      intel_p4_key: 'Consistência',    intel_p4_sub: 'entre sensores',
      intel_p5_key: 'Comportamento',   intel_p5_sub: 'de passagem',
      intel_p6_key: 'Histórico',       intel_p6_sub: 'validado anterior',

      /* s-video */
      video_label:  'Na Prática',
      video_title:  'Sistema em <span class="hl-g">operação real</span>',
      video_desc:   'Identificação em tempo real, múltiplas faixas, alta velocidade.',

      /* s-impact */
      impact_label:   'Impacto Operacional',
      impact_title:   'Ganhos diretos para a <span class="hl-t">operação</span>',
      impact_c1_title: 'Redução de OPEX',
      impact_c1_desc:  'Autovalidação elevada reduz equipe de revisão manual e retrabalho operacional.',
      impact_c1_tag:   '↓ Custo Operacional',
      impact_c2_title: 'Receita Protegida',
      impact_c2_desc:  'Redundância ativa e reprocessamento garantem que nenhuma transação seja perdida por falha técnica.',
      impact_c2_tag:   '↑ Taxa de Cobrança',
      impact_c3_title: 'Alta Disponibilidade',
      impact_c3_desc:  'Edge opera independente do Core — sem ponto único de falha. Operação continua mesmo em indisponibilidade parcial.',
      impact_c3_tag:   '↑ Uptime',
      impact_c4_title: 'Conformidade Regulatória',
      impact_c4_desc:  'Rastreabilidade completa de cada veículo em cada ponto — atende ANTT, auditorias de concessão e requisitos PER.',
      impact_c4_tag:   '↑ Conformidade',
      impact_c5_title: 'Longevidade do Investimento',
      impact_c5_desc:  'Plataforma aberta evolui com novas tecnologias sem substituição completa — investimento protegido no longo prazo.',
      impact_c5_tag:   '↑ Longevidade',
      impact_c6_title: 'Escalabilidade Real',
      impact_c6_desc:  'Replicação para novos pórticos e contratos com arquitetura padronizada — time-to-deploy drasticamente reduzido.',
      impact_c6_tag:   '↑ Crescimento',

      /* s-end */
      end_eyebrow: 'Free Flow',
      end_title:   'Não mais um sistema MLFF.<br><span class="stroke">Uma plataforma</span><br>para o futuro das rodovias.',
      end_tagline: 'Inteligência <span>que move.</span>',
      end_foot:    'AIVX TECNOLOGIA · MULTI LANE FREE FLOW PLATFORM',

      /* ARCH_STEPS */
      arch: [
        {
          label:   'Arquitetura · Visão Geral',
          title:   'Layout de Equipamentos',
          desc:    'Dois sentidos, duas faixas e acostamento cobertos por rede integrada de sensores — cada um acionado via gatilho inteligente do LIDAR 360°.',
          eqTitle: 'Layout Completo',
          eqDesc:  'Distribuição top-down dos sensores sobre as faixas e acostamento.',
          specs:   []
        },
        {
          label:   'Sensor 01 · Gatilho Principal',
          title:   'Sensor LIDAR 360°',
          desc:    'Cria identificador único por veículo. Define pontos de gatilho inteligentes sincronizando todos os sensores com base no percurso real do veículo.',
          eqTitle: 'LIDAR 360°',
          eqDesc:  'Varredura completa da pista. Perfil único por veículo com precisão centimétrica.',
          specs:   ['360° scan','ID único','Multi-faixa','Gatilho ativo']
        },
        {
          label:   'Sensor 02 · Leitura de Placa',
          title:   'OCR Frontal / Traseira',
          desc:    'Câmera VIDAR com duas lentes: OCR para placa e identificação de marca, modelo e cor. Até 120 FPS, captura a 320 km/h, processamento embarcado.',
          eqTitle: 'OCR Frontal / Traseira',
          eqDesc:  'Alta precisão em múltiplas faixas e alta velocidade.',
          specs:   ['120 FPS','320 km/h','Multi-faixa','IA embarcada']
        },
        {
          label:   'Sensor 03 · Classificação',
          title:   'Câmera de Eixo',
          desc:    'Deep learning para detecção e contagem de eixos 24/7. Gera imagens reconstruídas para confirmação visual e fornece metadados de classificação.',
          eqTitle: 'Câmera de Eixo',
          eqDesc:  'Reconhecimento por IA — classificação precisa em qualquer condição.',
          specs:   ['Deep Learning','24/7','Reconstrução visual','Metadados']
        },
        {
          label:   'Sensor 04 · Identificação TAG',
          title:   'Antena RFID / DSRC',
          desc:    'Leitura de TAGs veiculares por radiofrequência. Identificação complementar ao OCR — identificação redundante para frotas com TAG ativa.',
          eqTitle: 'Antena RFID',
          eqDesc:  'TAG passiva e ativa. Opera com OCR para identificação redundante.',
          specs:   ['RFID','DSRC','Multi-vendor','TAG ativa/passiva']
        }
      ]
    },

    /* ══════════════ ENGLISH ══════════════ */
    en: {
      /* s-hero */
      hero_sub:        'Open architecture. Precise identification. Protected revenue.',
      hero_stat1_val:  'LIDAR 360°',
      hero_stat1_lbl:  'Unique ID per vehicle',
      hero_stat2_val:  'API-First',
      hero_stat2_lbl:  'Native multi-vendor',
      hero_stat3_val:  'Redundancy',
      hero_stat3_lbl:  'Active at 300m',

      /* s-about */
      about_label:    'About Us',
      about_title:    'Technological intelligence for <span class="hl-p">critical operations</span>',
      about_desc:     'AIVX is a technology and innovation company developing intelligent solutions that drive efficiency and digital transformation — focused on highways, urban mobility and high-impact infrastructure.',
      about_pill1:    'Highways',
      about_pill2:    'ITS',
      about_pill3:    'CCTV',
      about_pill4:    'Free Flow',
      about_pill5:    'Urban Mobility',
      about_pill6:    'Infrastructure',
      about_sc1_val:  'ITS',
      about_sc1_lbl:  'Intelligent Transportation Systems — our DNA',
      about_sc2_val:  'API-First',
      about_sc2_lbl:  'Open architecture — integrates any technology',
      about_sc3_val:  'Zero Lock-in',
      about_sc3_lbl:  'Vendor independence by design',

      /* s-ff */
      ff_label:       'Multi Lane Free Flow',
      ff_title:       'Continuous tolling, <span class="hl-g">no physical barriers</span>',
      ff_desc:        'The Free Flow system represents the technological transition of Brazilian highways to a barrier-free tolling model. The focus is not just installing gantries, but digitizing the road network.',
      ff_tb1_title:   'Toll Fairness',
      ff_tb1_desc:    'The user pays only for the stretch traveled, eliminating flat-rate tolls that penalize short trips between plazas.',
      ff_tb2_title:   'Logistics Efficiency',
      ff_tb2_desc:    'Reduced logistics cost: less travel time and fuel consumption for fleets without "stop and go".',
      ff_tb3_title:   'Legal Framework',
      ff_tb3_desc:    'Law 14.157/2021 and ANTT Resolution No. 6.024/2024 make Free Flow mandatory in new federal and state concession bids.',
      ff_th1:         'Feature',
      ff_th2:         'Conv. Plaza',
      ff_th3:         'MLFF',
      ff_r1c1: 'Infrastructure',   ff_r1c2: 'Booths + barriers',     ff_r1c3: 'Gantry with sensors',
      ff_r2c1: 'Speed',            ff_r2c2: 'Mandatory reduction',   ff_r2c3: 'Cruising speed',
      ff_r3c1: 'Payment',          ff_r3c2: 'On-site at booth',      ff_r3c3: 'TAG or plate + app',
      ff_r4c1: 'Safety',           ff_r4c2: 'Collision risk',        ff_r4c3: 'Continuous flow',
      ff_r5c1: 'Capacity',         ff_r5c2: 'Limited by booths',     ff_r5c3: 'Unlimited (highway)',
      ff_r6c1: 'CO₂ Impact',       ff_r6c2: '↑ Stop and go',        ff_r6c3: '↓ Emissions per km',

      /* s-portico */
      portico_note:       'AIVX gantry in operation — BR-070',
      portico_label:      'Physical Structure',
      portico_title:      'The <span class="hl-t">AIVX</span> gantry in the field',
      portico_desc:       'Metal structure with strategically positioned sensors for full lane coverage, no blind spots, with integrated redundancy.',
      portico_ap1_title:  'OCR cameras on the crossbar',
      portico_ap1_desc:   'Front and rear plate reading + brand, model and color identification across all lanes simultaneously.',
      portico_ap2_title:  'LIDAR at center',
      portico_ap2_desc:   '360° scanning sensor positioned for full lane coverage. Acts as master trigger for all other sensors.',
      portico_ap3_title:  'RFID antennas on the sides',
      portico_ap3_desc:   'Complementary identification via electronic TAG — coverage for fleets with active identification.',

      /* s-infra */
      infra_label:  'Infrastructure',
      infra_title:  '<span class="hl-t">Network and Power</span> Infrastructure',
      infra_desc:   'Complete solution topology — from the Technical Room to the MLFF Cabinet at the gantry, with fiber redundancy, power distribution and equipment list.',

      /* s-lidar */
      lidar_label:  'Sensor 01 · Main Trigger',
      lidar_title:  'LIDAR <span class="hl-t">360°</span>',
      lidar_desc:   'LIDAR creates a unique vehicle identifier during the crossing. Unlike solutions that rely solely on timestamps, the system defines intelligent trigger points based on the vehicle\'s actual path.',

      /* s-ocr */
      ocr_label:    'Sensor 02 · Plate Reading',
      ocr_title:    'OCR <span class="hl-p">Front / Rear</span>',
      ocr_desc:     'Adaptive Recognition\'s VIDAR is a smart camera with two lenses: one for plate reading (OCR) and one for vehicle make, model and color identification.',

      /* s-eixo */
      eixo_label:   'Sensor 03 · Category Classification',
      eixo_title:   'Axle <span class="hl-t">Camera</span>',
      eixo_desc:    'Compact axle recognition and counting system with deep learning, designed specifically for Free Flow tolling. Operates 24/7 with embedded processing.',

      /* s-rfid */
      rfid_label:   'Sensor 04 · TAG Identification',
      rfid_title:   '<span class="hl-p">RFID / DSRC</span> Antennas',
      rfid_desc:    'Devices that transmit and receive radio frequency signals for reading vehicle TAGs. Complementary to OCR — ensuring maximum coverage for fleets with active TAG.',

      /* s-proc */
      proc_label:   'Processing Architecture',
      proc_title:   'Edge <span class="hl-t">·</span> Core',
      proc_desc:    'Edge + Core architecture ensures continuous operation even during partial failures. The system maintains local transit creation at the gantry and syncs with the central server when communication is restored.',

      /* s-dashboard */
      dash_label:   'Validation Interface',
      dash_title:   '<span class="hl-t">N2 Validation</span> Interface',
      dash_desc:    'All evidence for a transit in a single screen — axle image, OCR, redundancy, TAG and classification. Validation with full traceability.',

      /* s-n3 */
      n3_label:     'Final Validation',
      n3_title:     'N3 <span class="hl-t">Billable Transit</span>',
      n3_desc:      'Final layer responsible for consolidating validated transits and integration with billing systems and OSAs — with full traceability.',

      /* s-platform */
      plat_label:   'Software Architecture',
      plat_title:   '<span class="hl-p">Open</span> multi-vendor platform',
      plat_desc:    'The system is built with an API-first architecture, enabling integration with different manufacturers and market technologies. Eliminates excessive vendor dependency and ensures continuous evolution.',
      plat_c1_title: 'API-First',
      plat_c1_desc:  'Open interface for any integration — OCR, LIDAR, antennas, sensors and back-office from any manufacturer.',
      plat_c2_title: 'Native Multi-vendor',
      plat_c2_desc:  'Integration with multiple equipment brands without proprietary adapters or exclusive partnerships.',
      plat_c3_title: 'Continuous Evolution',
      plat_c3_desc:  'New market equipment and technologies integrate via API without replacing the core platform.',
      plat_c4_title: 'Vendor Independence',
      plat_c4_desc:  'Zero vendor lock-in by design — the client retains freedom to choose suppliers at any point in the lifecycle.',
      plat_c5_title: 'System Longevity',
      plat_c5_desc:  'Protected investment: the system evolves with the market without full replacement at each technology generation.',
      plat_c6_title: 'Contractual Flexibility',
      plat_c6_desc:  'Easy expansion, upgrade and component replacement — no single-vendor technical dependency clauses.',

      /* s-redund */
      redund_label:  'Advanced Redundancy',
      redund_title:  'Semi-gantry <span class="hl-p">active</span> at 300m',
      redund_desc:   'The redundant system positioned at 300 meters does not serve merely as passive contingency — it is an active element of operational verification and automatic performance auditing.',

      /* s-intel */
      intel_label:   'Operational Intelligence',
      intel_title:   '<span class="hl-g">Recurring user</span> learning',
      intel_desc:    'The system stores passage history for recurring vehicles — reducing operational rework and increasing the automatic validation rate over time.',
      intel_tb1_title: 'Per-vehicle history',
      intel_tb1_desc:  'Stores category, dimensional profile, passage behavior, OCR pattern and sensor consistency over time.',
      intel_tb2_title: 'Accelerated automatic validation',
      intel_tb2_desc:  'A known vehicle with the same operational pattern does not go through full re-validation — automatic validation is maintained while the pattern is consistent.',
      intel_tb3_title: 'Alert on relevant divergence',
      intel_tb3_desc:  'Only when there is a significant profile change, sensor inconsistency or notable historical difference is the transit directed for new analysis.',
      intel_params_hdr: 'Learning parameters',
      intel_p1_key: 'Category',      intel_p1_sub: 'vehicle type',
      intel_p2_key: 'Profile',       intel_p2_sub: 'dimensional',
      intel_p3_key: 'OCR Pattern',   intel_p3_sub: 'of reading',
      intel_p4_key: 'Consistency',   intel_p4_sub: 'across sensors',
      intel_p5_key: 'Behavior',      intel_p5_sub: 'at passage',
      intel_p6_key: 'History',       intel_p6_sub: 'previously validated',

      /* s-video */
      video_label:  'In Practice',
      video_title:  'System in <span class="hl-g">real operation</span>',
      video_desc:   'Real-time identification, multiple lanes, high speed.',

      /* s-impact */
      impact_label:   'Operational Impact',
      impact_title:   'Direct gains for <span class="hl-t">operations</span>',
      impact_c1_title: 'OPEX Reduction',
      impact_c1_desc:  'High auto-validation reduces manual review team and operational rework.',
      impact_c1_tag:   '↓ Operating Cost',
      impact_c2_title: 'Protected Revenue',
      impact_c2_desc:  'Active redundancy and reprocessing ensure no transaction is lost due to technical failure.',
      impact_c2_tag:   '↑ Collection Rate',
      impact_c3_title: 'High Availability',
      impact_c3_desc:  'Edge operates independently of Core — no single point of failure. Operations continue even during partial unavailability.',
      impact_c3_tag:   '↑ Uptime',
      impact_c4_title: 'Regulatory Compliance',
      impact_c4_desc:  'Full traceability of every vehicle at every point — meets ANTT, concession audits and PER requirements.',
      impact_c4_tag:   '↑ Compliance',
      impact_c5_title: 'Investment Longevity',
      impact_c5_desc:  'Open platform evolves with new technologies without full replacement — investment protected long-term.',
      impact_c5_tag:   '↑ Longevity',
      impact_c6_title: 'Real Scalability',
      impact_c6_desc:  'Replication to new gantries and contracts with standardized architecture — time-to-deploy drastically reduced.',
      impact_c6_tag:   '↑ Growth',

      /* s-end */
      end_eyebrow: 'Free Flow',
      end_title:   'Not just another MLFF system.<br><span class="stroke">A platform</span><br>for the future of highways.',
      end_tagline: 'Intelligence <span>that moves.</span>',
      end_foot:    'AIVX TECHNOLOGY · MULTI LANE FREE FLOW PLATFORM',

      /* ARCH_STEPS */
      arch: [
        {
          label:   'Architecture · Overview',
          title:   'Equipment Layout',
          desc:    'Two directions, two lanes and shoulder covered by an integrated sensor network — each triggered by the LIDAR 360° intelligent trigger.',
          eqTitle: 'Full Layout',
          eqDesc:  'Top-down distribution of sensors across lanes and shoulder.',
          specs:   []
        },
        {
          label:   'Sensor 01 · Main Trigger',
          title:   'LIDAR Sensor 360°',
          desc:    'Creates a unique vehicle identifier. Defines intelligent trigger points by synchronizing all sensors based on the vehicle\'s actual path.',
          eqTitle: 'LIDAR 360°',
          eqDesc:  'Full lane scan. Unique vehicle profile with centimetric precision.',
          specs:   ['360° scan','Unique ID','Multi-lane','Active trigger']
        },
        {
          label:   'Sensor 02 · Plate Reading',
          title:   'OCR Front / Rear',
          desc:    'VIDAR camera with two lenses: OCR for plate and make, model and color identification. Up to 120 FPS, capture at 320 km/h, embedded processing.',
          eqTitle: 'OCR Front / Rear',
          eqDesc:  'High precision in multiple lanes and at high speed.',
          specs:   ['120 FPS','320 km/h','Multi-lane','Embedded AI']
        },
        {
          label:   'Sensor 03 · Classification',
          title:   'Axle Camera',
          desc:    'Deep learning for axle detection and counting 24/7. Generates reconstructed images for visual confirmation and provides classification metadata.',
          eqTitle: 'Axle Camera',
          eqDesc:  'AI recognition — precise classification in any condition.',
          specs:   ['Deep Learning','24/7','Visual reconstruction','Metadata']
        },
        {
          label:   'Sensor 04 · TAG Identification',
          title:   'RFID / DSRC Antenna',
          desc:    'Reading vehicle TAGs via radio frequency. Complementary identification to OCR — redundant identification for fleets with active TAG.',
          eqTitle: 'RFID Antenna',
          eqDesc:  'Passive and active TAG. Operates with OCR for redundant identification.',
          specs:   ['RFID','DSRC','Multi-vendor','Active/passive TAG']
        }
      ]
    },

    /* ══════════════ ESPAÑOL ══════════════ */
    es: {
      /* s-hero */
      hero_sub:        'Arquitectura abierta. Identificación precisa. Ingresos protegidos.',
      hero_stat1_val:  'LIDAR 360°',
      hero_stat1_lbl:  'ID único por vehículo',
      hero_stat2_val:  'API-First',
      hero_stat2_lbl:  'Multi-vendor nativo',
      hero_stat3_val:  'Redundancia',
      hero_stat3_lbl:  'Activa a 300m',

      /* s-about */
      about_label:    'Quiénes Somos',
      about_title:    'Inteligencia tecnológica para <span class="hl-p">operaciones críticas</span>',
      about_desc:     'AIVX es una empresa de tecnología e innovación que desarrolla soluciones inteligentes para impulsar la eficiencia y la transformación digital — con foco en autopistas, movilidad urbana e infraestructura de alto impacto.',
      about_pill1:    'Autopistas',
      about_pill2:    'ITS',
      about_pill3:    'CCTV',
      about_pill4:    'Free Flow',
      about_pill5:    'Movilidad Urbana',
      about_pill6:    'Infraestructura',
      about_sc1_val:  'ITS',
      about_sc1_lbl:  'Sistemas Inteligentes de Transporte — nuestro ADN',
      about_sc2_val:  'API-First',
      about_sc2_lbl:  'Arquitectura abierta — integra cualquier tecnología',
      about_sc3_val:  'Zero Lock-in',
      about_sc3_lbl:  'Independencia de proveedor por diseño',

      /* s-ff */
      ff_label:       'Multi Lane Free Flow',
      ff_title:       'Cobro continuo, <span class="hl-g">sin barreras físicas</span>',
      ff_desc:        'El sistema Free Flow representa la transición tecnológica de las autopistas hacia un modelo de cobro sin barreras físicas. El foco no es solo instalar pórticos, sino digitalizar la red vial.',
      ff_tb1_title:   'Justicia Tarifaria',
      ff_tb1_desc:    'El usuario paga solo por el tramo recorrido, eliminando la tarifa fija que penaliza los trayectos cortos entre plazas.',
      ff_tb2_title:   'Eficiencia Logística',
      ff_tb2_desc:    'Reducción del costo logístico: menor tiempo de viaje y consumo de combustible de flotas sin "para y arranca".',
      ff_tb3_title:   'Marco Legal',
      ff_tb3_desc:    'La Ley 14.157/2021 y la Resolución ANTT N° 6.024/2024 hacen del Free Flow un requisito en nuevas licitaciones de concesión federal y estatal.',
      ff_th1:         'Característica',
      ff_th2:         'Plaza Conv.',
      ff_th3:         'MLFF',
      ff_r1c1: 'Infraestructura',  ff_r1c2: 'Cabinas + barreras',    ff_r1c3: 'Pórtico con sensores',
      ff_r2c1: 'Velocidad',        ff_r2c2: 'Reducción obligatoria', ff_r2c3: 'Velocidad de crucero',
      ff_r3c1: 'Pago',             ff_r3c2: 'En el momento en cabina',ff_r3c3: 'TAG o placa + app',
      ff_r4c1: 'Seguridad',        ff_r4c2: 'Riesgo de colisiones',  ff_r4c3: 'Flujo continuo',
      ff_r5c1: 'Capacidad',        ff_r5c2: 'Limitada por cabinas',  ff_r5c3: 'Ilimitada (autopista)',
      ff_r6c1: 'Impacto CO₂',      ff_r6c2: '↑ Para y arranca',      ff_r6c3: '↓ Emisiones por km',

      /* s-portico */
      portico_note:       'Pórtico AIVX en operación — BR-070',
      portico_label:      'Estructura Física',
      portico_title:      'El pórtico <span class="hl-t">AIVX</span> en campo',
      portico_desc:       'Estructura metálica con sensores posicionados estratégicamente para cobertura total de carriles, sin punto ciego, con redundancia integrada.',
      portico_ap1_title:  'Cámaras OCR en el travesaño',
      portico_ap1_desc:   'Lectura de placa frontal y trasera + identificación de marca, modelo y color en todos los carriles simultáneamente.',
      portico_ap2_title:  'LIDAR en el centro',
      portico_ap2_desc:   'Sensor de barrido 360° posicionado para cobertura total de la vía. Actúa como disparador maestro de todos los demás sensores.',
      portico_ap3_title:  'Antenas RFID en los laterales',
      portico_ap3_desc:   'Identificación complementaria vía TAG electrónica — cobertura para flotas con identificación activa.',

      /* s-infra */
      infra_label:  'Infraestructura',
      infra_title:  'Infraestructura de <span class="hl-t">Red y Energía</span>',
      infra_desc:   'Topología completa de la solución — desde la Sala Técnica hasta el Armario MLFF en el pórtico, con redundancia de fibra, distribución de energía y lista de equipos.',

      /* s-lidar */
      lidar_label:  'Sensor 01 · Disparador Principal',
      lidar_title:  'LIDAR <span class="hl-t">360°</span>',
      lidar_desc:   'El LIDAR crea un identificador único del vehículo durante el cruce. A diferencia de soluciones que usan solo marca de tiempo, el sistema define puntos de disparo inteligentes basados en la trayectoria real del vehículo.',

      /* s-ocr */
      ocr_label:    'Sensor 02 · Lectura de Matrícula',
      ocr_title:    'OCR <span class="hl-p">Frontal / Trasera</span>',
      ocr_desc:     'La VIDAR de Adaptive Recognition es una cámara inteligente con dos lentes: una para lectura de matrículas (OCR) y otra para identificación de marca, modelo y color del vehículo.',

      /* s-eixo */
      eixo_label:   'Sensor 03 · Clasificación de Categoría',
      eixo_title:   'Cámara de <span class="hl-t">Ejes</span>',
      eixo_desc:    'Sistema compacto de reconocimiento y conteo de ejes con deep learning, diseñado específicamente para peaje Free Flow. Opera 24/7 con procesamiento embebido.',

      /* s-rfid */
      rfid_label:   'Sensor 04 · Identificación TAG',
      rfid_title:   'Antenas <span class="hl-p">RFID / DSRC</span>',
      rfid_desc:    'Dispositivos que transmiten y reciben señales de radiofrecuencia para la lectura de TAGs vehiculares. Identificación complementaria al OCR — garantizando cobertura máxima para flotas con TAG activa.',

      /* s-proc */
      proc_label:   'Arquitectura de Procesamiento',
      proc_title:   'Edge <span class="hl-t">·</span> Core',
      proc_desc:    'La arquitectura Edge + Core garantiza operación continua incluso ante fallas parciales. El sistema mantiene la creación de tránsitos localmente en el pórtico y sincroniza con el servidor central cuando se restaura la comunicación.',

      /* s-dashboard */
      dash_label:   'Interfaz de Validación',
      dash_title:   'Interfaz de <span class="hl-t">Validación N2</span>',
      dash_desc:    'Todas las evidencias de un tránsito en una sola pantalla — imagen de ejes, OCR, redundancia, TAG y clasificación. Validación con trazabilidad total.',

      /* s-n3 */
      n3_label:     'Validación Final',
      n3_title:     'N3 <span class="hl-t">Tránsito Cobrable</span>',
      n3_desc:      'Capa final responsable de la consolidación de los tránsitos validados e integración con los sistemas de cobro y OSAs — con trazabilidad completa.',

      /* s-platform */
      plat_label:   'Arquitectura de Software',
      plat_title:   'Plataforma <span class="hl-p">abierta</span> y multi-vendor',
      plat_desc:    'El sistema se desarrolla con arquitectura API-first, permitiendo integración con diferentes fabricantes y tecnologías de mercado. Elimina la dependencia excesiva de proveedores específicos y garantiza evolución continua.',
      plat_c1_title: 'API-First',
      plat_c1_desc:  'Interfaz abierta para cualquier integración — OCR, LIDAR, antenas, sensores y back-office de cualquier fabricante.',
      plat_c2_title: 'Multi-vendor Nativo',
      plat_c2_desc:  'Integración con múltiples marcas de equipos sin necesidad de adaptadores propietarios o alianzas exclusivas.',
      plat_c3_title: 'Evolución Continua',
      plat_c3_desc:  'Nuevos equipos y tecnologías de mercado se integran vía API sin reemplazar la plataforma central.',
      plat_c4_title: 'Independencia de Proveedor',
      plat_c4_desc:  'Zero vendor lock-in por diseño — el cliente mantiene libertad de elección de proveedores en cualquier punto del ciclo de vida.',
      plat_c5_title: 'Longevidad del Sistema',
      plat_c5_desc:  'Inversión protegida: el sistema evoluciona con el mercado sin necesidad de reemplazo completo en cada generación tecnológica.',
      plat_c6_title: 'Flexibilidad Contractual',
      plat_c6_desc:  'Facilidad de expansión, actualización y sustitución de componentes — sin cláusulas de dependencia técnica de proveedor único.',

      /* s-redund */
      redund_label:  'Redundancia Avanzada',
      redund_title:  'Semi-pórtico <span class="hl-p">activo</span> a 300m',
      redund_desc:   'El sistema redundante posicionado a 300 metros no sirve solo como contingencia pasiva — es un elemento activo de verificación operacional y auditoría automática de rendimiento.',

      /* s-intel */
      intel_label:   'Inteligencia Operacional',
      intel_title:   'Aprendizaje de <span class="hl-g">usuario recurrente</span>',
      intel_desc:    'El sistema almacena el historial de pasos de vehículos recurrentes — reduciendo el retrabajo operacional y aumentando la tasa de validación automática con el tiempo.',
      intel_tb1_title: 'Historial por vehículo',
      intel_tb1_desc:  'Almacena categoría, perfil dimensional, comportamiento de paso, patrón OCR y consistencia entre sensores a lo largo del tiempo.',
      intel_tb2_title: 'Validación automática acelerada',
      intel_tb2_desc:  'Un vehículo ya conocido con el mismo patrón operacional no pasa por una nueva validación completa — la validación automática se mantiene mientras el patrón sea consistente.',
      intel_tb3_title: 'Alerta por divergencia relevante',
      intel_tb3_desc:  'Solo cuando hay un cambio significativo de perfil, inconsistencia entre sensores o diferencia notable del historial, el tránsito se dirige a nuevo análisis.',
      intel_params_hdr: 'Parámetros de aprendizaje',
      intel_p1_key: 'Categoría',     intel_p1_sub: 'del vehículo',
      intel_p2_key: 'Perfil',        intel_p2_sub: 'dimensional',
      intel_p3_key: 'Patrón OCR',    intel_p3_sub: 'de lectura',
      intel_p4_key: 'Consistencia',  intel_p4_sub: 'entre sensores',
      intel_p5_key: 'Comportamiento',intel_p5_sub: 'de paso',
      intel_p6_key: 'Historial',     intel_p6_sub: 'validado anterior',

      /* s-video */
      video_label:  'En Práctica',
      video_title:  'Sistema en <span class="hl-g">operación real</span>',
      video_desc:   'Identificación en tiempo real, múltiples carriles, alta velocidad.',

      /* s-impact */
      impact_label:   'Impacto Operacional',
      impact_title:   'Ganancias directas para la <span class="hl-t">operación</span>',
      impact_c1_title: 'Reducción de OPEX',
      impact_c1_desc:  'La alta autovalidación reduce el equipo de revisión manual y el retrabajo operacional.',
      impact_c1_tag:   '↓ Costo Operativo',
      impact_c2_title: 'Ingresos Protegidos',
      impact_c2_desc:  'La redundancia activa y el reprocesamiento garantizan que ninguna transacción se pierda por falla técnica.',
      impact_c2_tag:   '↑ Tasa de Cobro',
      impact_c3_title: 'Alta Disponibilidad',
      impact_c3_desc:  'Edge opera independiente del Core — sin punto único de falla. La operación continúa incluso ante indisponibilidad parcial.',
      impact_c3_tag:   '↑ Uptime',
      impact_c4_title: 'Cumplimiento Regulatorio',
      impact_c4_desc:  'Trazabilidad completa de cada vehículo en cada punto — cumple con ANTT, auditorías de concesión y requisitos PER.',
      impact_c4_tag:   '↑ Cumplimiento',
      impact_c5_title: 'Longevidad de la Inversión',
      impact_c5_desc:  'La plataforma abierta evoluciona con nuevas tecnologías sin reemplazo completo — inversión protegida a largo plazo.',
      impact_c5_tag:   '↑ Longevidad',
      impact_c6_title: 'Escalabilidad Real',
      impact_c6_desc:  'Replicación a nuevos pórticos y contratos con arquitectura estandarizada — time-to-deploy drásticamente reducido.',
      impact_c6_tag:   '↑ Crecimiento',

      /* s-end */
      end_eyebrow: 'Free Flow',
      end_title:   'No más un sistema MLFF.<br><span class="stroke">Una plataforma</span><br>para el futuro de las autopistas.',
      end_tagline: 'Inteligencia <span>que mueve.</span>',
      end_foot:    'AIVX TECNOLOGÍA · MULTI LANE FREE FLOW PLATFORM',

      /* ARCH_STEPS */
      arch: [
        {
          label:   'Arquitectura · Visión General',
          title:   'Distribución de Equipos',
          desc:    'Dos sentidos, dos carriles y acotamiento cubiertos por una red integrada de sensores — cada uno activado por el disparador inteligente del LIDAR 360°.',
          eqTitle: 'Distribución Completa',
          eqDesc:  'Distribución top-down de los sensores sobre los carriles y acotamiento.',
          specs:   []
        },
        {
          label:   'Sensor 01 · Disparador Principal',
          title:   'Sensor LIDAR 360°',
          desc:    'Crea un identificador único por vehículo. Define puntos de disparo inteligentes sincronizando todos los sensores con base en la trayectoria real del vehículo.',
          eqTitle: 'LIDAR 360°',
          eqDesc:  'Barrido completo de la vía. Perfil único por vehículo con precisión centimétrica.',
          specs:   ['360° scan','ID único','Multi-carril','Disparador activo']
        },
        {
          label:   'Sensor 02 · Lectura de Matrícula',
          title:   'OCR Frontal / Trasera',
          desc:    'Cámara VIDAR con dos lentes: OCR para matrícula e identificación de marca, modelo y color. Hasta 120 FPS, captura a 320 km/h, procesamiento embebido.',
          eqTitle: 'OCR Frontal / Trasera',
          eqDesc:  'Alta precisión en múltiples carriles y alta velocidad.',
          specs:   ['120 FPS','320 km/h','Multi-carril','IA embebida']
        },
        {
          label:   'Sensor 03 · Clasificación',
          title:   'Cámara de Ejes',
          desc:    'Deep learning para detección y conteo de ejes 24/7. Genera imágenes reconstruidas para confirmación visual y provee metadatos de clasificación.',
          eqTitle: 'Cámara de Ejes',
          eqDesc:  'Reconocimiento por IA — clasificación precisa en cualquier condición.',
          specs:   ['Deep Learning','24/7','Reconstrucción visual','Metadatos']
        },
        {
          label:   'Sensor 04 · Identificación TAG',
          title:   'Antena RFID / DSRC',
          desc:    'Lectura de TAGs vehiculares por radiofrecuencia. Identificación complementaria al OCR — identificación redundante para flotas con TAG activa.',
          eqTitle: 'Antena RFID',
          eqDesc:  'TAG pasiva y activa. Opera con OCR para identificación redundante.',
          specs:   ['RFID','DSRC','Multi-vendor','TAG activa/pasiva']
        }
      ]
    }
  };

  /* ── applyLang ── */
  function applyLang(lang) {
    var t = TRANSLATIONS[lang];
    if (!t) return;

    /* s-hero */
    setText('hero-sub',        t.hero_sub);
    setText('hero-stat1-val',  t.hero_stat1_val);
    setText('hero-stat1-lbl',  t.hero_stat1_lbl);
    setText('hero-stat2-val',  t.hero_stat2_val);
    setText('hero-stat2-lbl',  t.hero_stat2_lbl);
    setText('hero-stat3-val',  t.hero_stat3_val);
    setText('hero-stat3-lbl',  t.hero_stat3_lbl);

    /* s-about */
    setText('about-label',   t.about_label);
    set('about-title',       t.about_title);
    setText('about-desc',    t.about_desc);
    setText('about-pill1',   t.about_pill1);
    setText('about-pill2',   t.about_pill2);
    setText('about-pill3',   t.about_pill3);
    setText('about-pill4',   t.about_pill4);
    setText('about-pill5',   t.about_pill5);
    setText('about-pill6',   t.about_pill6);
    setText('about-sc1-val', t.about_sc1_val);
    setText('about-sc1-lbl', t.about_sc1_lbl);
    setText('about-sc2-val', t.about_sc2_val);
    setText('about-sc2-lbl', t.about_sc2_lbl);
    setText('about-sc3-val', t.about_sc3_val);
    setText('about-sc3-lbl', t.about_sc3_lbl);

    /* s-ff */
    setText('ff-label',     t.ff_label);
    set('ff-title',         t.ff_title);
    setText('ff-desc',      t.ff_desc);
    setText('ff-tb1-title', t.ff_tb1_title);
    setText('ff-tb1-desc',  t.ff_tb1_desc);
    setText('ff-tb2-title', t.ff_tb2_title);
    setText('ff-tb2-desc',  t.ff_tb2_desc);
    setText('ff-tb3-title', t.ff_tb3_title);
    setText('ff-tb3-desc',  t.ff_tb3_desc);
    setText('ff-th1', t.ff_th1);
    setText('ff-th2', t.ff_th2);
    setText('ff-th3', t.ff_th3);
    setText('ff-r1c1', t.ff_r1c1); setText('ff-r1c2', t.ff_r1c2); setText('ff-r1c3', t.ff_r1c3);
    setText('ff-r2c1', t.ff_r2c1); setText('ff-r2c2', t.ff_r2c2); setText('ff-r2c3', t.ff_r2c3);
    setText('ff-r3c1', t.ff_r3c1); setText('ff-r3c2', t.ff_r3c2); setText('ff-r3c3', t.ff_r3c3);
    setText('ff-r4c1', t.ff_r4c1); setText('ff-r4c2', t.ff_r4c2); setText('ff-r4c3', t.ff_r4c3);
    setText('ff-r5c1', t.ff_r5c1); setText('ff-r5c2', t.ff_r5c2); setText('ff-r5c3', t.ff_r5c3);
    setText('ff-r6c1', t.ff_r6c1); setText('ff-r6c2', t.ff_r6c2); setText('ff-r6c3', t.ff_r6c3);

    /* s-portico */
    setText('portico-note',      t.portico_note);
    setText('portico-label',     t.portico_label);
    set('portico-title',         t.portico_title);
    setText('portico-desc',      t.portico_desc);
    setText('portico-ap1-title', t.portico_ap1_title);
    setText('portico-ap1-desc',  t.portico_ap1_desc);
    setText('portico-ap2-title', t.portico_ap2_title);
    setText('portico-ap2-desc',  t.portico_ap2_desc);
    setText('portico-ap3-title', t.portico_ap3_title);
    setText('portico-ap3-desc',  t.portico_ap3_desc);

    /* s-infra */
    setText('infra-label', t.infra_label);
    set('infra-title',     t.infra_title);
    setText('infra-desc',  t.infra_desc);

    /* s-lidar */
    setText('lidar-label', t.lidar_label);
    set('lidar-title',     t.lidar_title);
    setText('lidar-desc',  t.lidar_desc);

    /* s-ocr */
    setText('ocr-label', t.ocr_label);
    set('ocr-title',     t.ocr_title);
    setText('ocr-desc',  t.ocr_desc);

    /* s-eixo */
    setText('eixo-label', t.eixo_label);
    set('eixo-title',     t.eixo_title);
    setText('eixo-desc',  t.eixo_desc);

    /* s-rfid */
    setText('rfid-label', t.rfid_label);
    set('rfid-title',     t.rfid_title);
    setText('rfid-desc',  t.rfid_desc);

    /* s-proc */
    setText('proc-label', t.proc_label);
    set('proc-title',     t.proc_title);
    setText('proc-desc',  t.proc_desc);

    /* s-dashboard */
    setText('dash-label', t.dash_label);
    set('dash-title',     t.dash_title);
    setText('dash-desc',  t.dash_desc);

    /* s-n3 */
    setText('n3-label', t.n3_label);
    set('n3-title',     t.n3_title);
    setText('n3-desc',  t.n3_desc);

    /* s-platform */
    setText('plat-label', t.plat_label);
    set('plat-title',     t.plat_title);
    setText('plat-desc',  t.plat_desc);
    for (var i = 1; i <= 6; i++) {
      setText('plat-c' + i + '-title', t['plat_c' + i + '_title']);
      setText('plat-c' + i + '-desc',  t['plat_c' + i + '_desc']);
    }

    /* s-redund */
    setText('redund-label', t.redund_label);
    set('redund-title',     t.redund_title);
    setText('redund-desc',  t.redund_desc);

    /* s-intel */
    setText('intel-label',       t.intel_label);
    set('intel-title',           t.intel_title);
    setText('intel-desc',        t.intel_desc);
    setText('intel-tb1-title',   t.intel_tb1_title);
    setText('intel-tb1-desc',    t.intel_tb1_desc);
    setText('intel-tb2-title',   t.intel_tb2_title);
    setText('intel-tb2-desc',    t.intel_tb2_desc);
    setText('intel-tb3-title',   t.intel_tb3_title);
    setText('intel-tb3-desc',    t.intel_tb3_desc);
    setText('intel-params-hdr',  t.intel_params_hdr);
    for (var j = 1; j <= 6; j++) {
      setText('intel-p' + j + '-key', t['intel_p' + j + '_key']);
      setText('intel-p' + j + '-sub', t['intel_p' + j + '_sub']);
    }

    /* s-video */
    setText('video-label', t.video_label);
    set('video-title',     t.video_title);
    setText('video-desc',  t.video_desc);

    /* s-impact */
    setText('impact-label', t.impact_label);
    set('impact-title',     t.impact_title);
    for (var k = 1; k <= 6; k++) {
      setText('impact-c' + k + '-title', t['impact_c' + k + '_title']);
      setText('impact-c' + k + '-desc',  t['impact_c' + k + '_desc']);
      setText('impact-c' + k + '-tag',   t['impact_c' + k + '_tag']);
    }

    /* s-end */
    setText('end-eyebrow', t.end_eyebrow);
    set('end-title',       t.end_title);
    set('end-tagline',     t.end_tagline);
    setText('end-foot',    t.end_foot);

    /* ARCH_STEPS — update window.ARCH_STEPS and re-render current step */
    if (window.ARCH_STEPS && t.arch) {
      t.arch.forEach(function (step, i) {
        if (window.ARCH_STEPS[i]) {
          window.ARCH_STEPS[i].label   = step.label;
          window.ARCH_STEPS[i].title   = step.title;
          window.ARCH_STEPS[i].desc    = step.desc;
          window.ARCH_STEPS[i].eqTitle = step.eqTitle;
          window.ARCH_STEPS[i].eqDesc  = step.eqDesc;
          window.ARCH_STEPS[i].specs   = step.specs;
        }
      });
      var cur = window.archGetCurrent ? window.archGetCurrent() : 0;
      if (window.archGoTo) window.archGoTo(cur);
    }

    /* arch step label text node (visible counter) */
    var archLbl = document.getElementById('archStepLabel');
    if (archLbl && window.ARCH_STEPS) {
      var cur2 = window.archGetCurrent ? window.archGetCurrent() : 0;
      archLbl.textContent = window.ARCH_STEPS[cur2].label + ' — ' + (cur2 + 1) + ' / ' + window.ARCH_STEPS.length;
    }
  }

  /* ── switcher UI ── */
  document.addEventListener('DOMContentLoaded', function () {
    var saved = localStorage.getItem('mlff-lang') || 'pt';
    var sw = document.getElementById('lang-switcher');
    if (sw) {
      [['PT','pt'],['EN','en'],['ES','es']].forEach(function (pair) {
        var btn = document.createElement('button');
        btn.className = 'lang-btn' + (pair[1] === saved ? ' active' : '');
        btn.textContent = pair[0];
        btn.onclick = function () {
          localStorage.setItem('mlff-lang', pair[1]);
          document.querySelectorAll('.lang-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          applyLang(pair[1]);
        };
        sw.appendChild(btn);
      });
    }
    if (saved !== 'pt') applyLang(saved);
  });

})();
