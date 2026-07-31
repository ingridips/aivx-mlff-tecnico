"""
Adiciona IDs de tradução ao index_tecnico.html.
Não altera nenhum layout, CSS ou estrutura.
Resultado: index_tecnico.html → mlff-tecnico/index_with_ids.html
"""
SRC  = 'C:/Users/ingri/OneDrive/Documentos/Projetos/AIVX - Institucional/mlff-tecnico/index_tecnico.html'
DEST = 'C:/Users/ingri/OneDrive/Documentos/Projetos/AIVX - Institucional/mlff-tecnico/index_with_ids.html'

with open(SRC, 'r', encoding='utf-8') as f:
    c = f.read()

def sub1(old, new, tag=''):
    global c
    if old not in c:
        print(f'[WARN] NOT FOUND: {tag or old[:70]}')
        return
    c = c.replace(old, new, 1)

# ── S-HERO ─────────────────────────────────────────────────
sub1('<p class="hero-sub">Arquitetura aberta.',
     '<p class="hero-sub" id="hero-sub">Arquitetura aberta.')

sub1('<div class="hs-val">LIDAR 360°</div><div class="hs-lbl">ID único por veículo</div>',
     '<div class="hs-val" id="hero-stat1-val">LIDAR 360°</div><div class="hs-lbl" id="hero-stat1-lbl">ID único por veículo</div>')

sub1('<div class="hs-val">API-First</div><div class="hs-lbl">Multi-vendor nativo</div>',
     '<div class="hs-val" id="hero-stat2-val">API-First</div><div class="hs-lbl" id="hero-stat2-lbl">Multi-vendor nativo</div>')

sub1('<div class="hs-val">Redundância</div><div class="hs-lbl">Ativa a 300m</div>',
     '<div class="hs-val" id="hero-stat3-val">Redundância</div><div class="hs-lbl" id="hero-stat3-lbl">Ativa a 300m</div>')

# ── S-ABOUT ────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Quem Somos</p>',
     '<p class="sec-label reveal" id="about-label">Quem Somos</p>')

sub1('<h2 class="sec-title reveal r1">Inteligência tecnológica para <span class="hl-p">operações críticas</span></h2>',
     '<h2 class="sec-title reveal r1" id="about-title">Inteligência tecnológica para <span class="hl-p">operações críticas</span></h2>')

sub1('<p class="sec-desc reveal r2">A AIVX é uma empresa',
     '<p class="sec-desc reveal r2" id="about-desc">A AIVX é uma empresa')

sub1('<span class="pill">Rodovias</span>',
     '<span class="pill" id="about-pill1">Rodovias</span>')
sub1('<span class="pill">ITS</span>',
     '<span class="pill" id="about-pill2">ITS</span>')
sub1('<span class="pill">CFTV</span>',
     '<span class="pill" id="about-pill3">CFTV</span>')
sub1('<span class="pill">Free Flow</span>',
     '<span class="pill" id="about-pill4">Free Flow</span>')
sub1('<span class="pill">Mobilidade Urbana</span>',
     '<span class="pill" id="about-pill5">Mobilidade Urbana</span>')
sub1('<span class="pill">Infraestrutura</span>',
     '<span class="pill" id="about-pill6">Infraestrutura</span>')

sub1('<div class="sc-val">ITS</div><div class="sc-lbl">Sistemas Inteligentes de Transporte — nosso DNA</div>',
     '<div class="sc-val" id="about-sc1-val">ITS</div><div class="sc-lbl" id="about-sc1-lbl">Sistemas Inteligentes de Transporte — nosso DNA</div>')

sub1('<div class="sc-val">API-First</div><div class="sc-lbl">Arquitetura aberta — integra qualquer tecnologia</div>',
     '<div class="sc-val" id="about-sc2-val">API-First</div><div class="sc-lbl" id="about-sc2-lbl">Arquitetura aberta — integra qualquer tecnologia</div>')

sub1('<div class="sc-val">Zero Lock-in</div><div class="sc-lbl">Independência de fabricante por design</div>',
     '<div class="sc-val" id="about-sc3-val">Zero Lock-in</div><div class="sc-lbl" id="about-sc3-lbl">Independência de fabricante por design</div>')

# ── S-FF ───────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Multi Lane Free Flow</p>',
     '<p class="sec-label reveal" id="ff-label">Multi Lane Free Flow</p>')

sub1('<h2 class="sec-title reveal r1">Cobrança contínua, <span class="hl-g">sem barreiras físicas</span></h2>',
     '<h2 class="sec-title reveal r1" id="ff-title">Cobrança contínua, <span class="hl-g">sem barreiras físicas</span></h2>')

sub1('<p class="sec-desc reveal r2">O sistema de Free Flow',
     '<p class="sec-desc reveal r2" id="ff-desc">O sistema de Free Flow')

sub1('<div class="tb-title">Justiça Tarifária</div><div class="tb-desc">O usuário paga',
     '<div class="tb-title" id="ff-tb1-title">Justiça Tarifária</div><div class="tb-desc" id="ff-tb1-desc">O usuário paga')

sub1('<div class="tb-title">Eficiência Logística</div><div class="tb-desc">Redução do Custo Brasil',
     '<div class="tb-title" id="ff-tb2-title">Eficiência Logística</div><div class="tb-desc" id="ff-tb2-desc">Redução do Custo Brasil')

sub1('<div class="tb-title">Marco Legal</div><div class="tb-desc">Lei 14.157/2021',
     '<div class="tb-title" id="ff-tb3-title">Marco Legal</div><div class="tb-desc" id="ff-tb3-desc">Lei 14.157/2021')

# Tabela comparativa
sub1('<th>Característica</th>', '<th id="ff-th1">Característica</th>')
sub1('<th>Praça Conv.</th>',    '<th id="ff-th2">Praça Conv.</th>')
sub1('<th>MLFF</th>',           '<th id="ff-th3">MLFF</th>')

for row, (c1, c2r, c2g) in enumerate([
    ('Infraestrutura', 'Cabines + barreiras', 'Pórtico com sensores'),
    ('Velocidade',     'Redução obrigatória', 'Velocidade de cruzeiro'),
    ('Pagamento',      'No ato na cabine',    'TAG ou placa + app'),
    ('Segurança',      'Risco de colisões',   'Fluxo contínuo'),
    ('Capacidade',     'Limitada por cabines','Ilimitada (rodovia)'),
], start=1):
    sub1(f'<td>{c1}</td>', f'<td id="ff-r{row}c1">{c1}</td>')
    sub1(f'<td class="td-r">{c2r}</td>', f'<td class="td-r" id="ff-r{row}c2">{c2r}</td>')
    sub1(f'<td class="td-g">{c2g}</td>', f'<td class="td-g" id="ff-r{row}c3">{c2g}</td>')

# Row 6 (CO2) — special chars
sub1('<td>Impacto CO₂</td>',        '<td id="ff-r6c1">Impacto CO₂</td>')
sub1('<td class="td-r">↑ Para e arranca</td>', '<td class="td-r" id="ff-r6c2">↑ Para e arranca</td>')
sub1('<td class="td-g">↓ Emissõe', '<td class="td-g" id="ff-r6c3">↓ Emissõe')

# ── S-PORTICO ──────────────────────────────────────────────
sub1('<p class="portico-note">Pórtico AIVX em operação',
     '<p class="portico-note" id="portico-note">Pórtico AIVX em operação')

sub1('<p class="sec-label reveal">Estrutura Física</p>',
     '<p class="sec-label reveal" id="portico-label">Estrutura Física</p>')

sub1('<h2 class="sec-title reveal r1">O pórtico <span class="hl-t">AIVX</span> em campo</h2>',
     '<h2 class="sec-title reveal r1" id="portico-title">O pórtico <span class="hl-t">AIVX</span> em campo</h2>')

sub1('<p class="sec-desc reveal r2">Estrutura metálica com sensores',
     '<p class="sec-desc reveal r2" id="portico-desc">Estrutura metálica com sensores')

sub1('<div class="ap-title">Câmeras OCR na travessa</div><div class="ap-desc">Leitura de placa frontal',
     '<div class="ap-title" id="portico-ap1-title">Câmeras OCR na travessa</div><div class="ap-desc" id="portico-ap1-desc">Leitura de placa frontal')

sub1('<div class="ap-title">LIDAR no centro</div><div class="ap-desc">Sensor de varredura',
     '<div class="ap-title" id="portico-ap2-title">LIDAR no centro</div><div class="ap-desc" id="portico-ap2-desc">Sensor de varredura')

sub1('<div class="ap-title">Antenas RFID nas laterais</div><div class="ap-desc">Identificação complementar via TAG',
     '<div class="ap-title" id="portico-ap3-title">Antenas RFID nas laterais</div><div class="ap-desc" id="portico-ap3-desc">Identificação complementar via TAG')

# ── S-INFRA ────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Infraestrutura</p>',
     '<p class="sec-label reveal" id="infra-label">Infraestrutura</p>')

sub1('<h2 class="sec-title reveal r1" style="margin-bottom:.2rem">Infraestrutura de <span class="hl-t">Rede e Energia</span></h2>',
     '<h2 class="sec-title reveal r1" style="margin-bottom:.2rem" id="infra-title">Infraestrutura de <span class="hl-t">Rede e Energia</span></h2>')

sub1('<p style="font-size:.88rem;color:var(--muted);line-height:1.4" class="reveal r2">Topologia completa da solução',
     '<p style="font-size:.88rem;color:var(--muted);line-height:1.4" class="reveal r2" id="infra-desc">Topologia completa da solução')

# ── S-LIDAR ────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Sensor 01 · Gatilho Principal</p>',
     '<p class="sec-label reveal" id="lidar-label">Sensor 01 · Gatilho Principal</p>')

sub1('<h2 class="sec-title reveal r1">LIDAR <span class="hl-t">360°</span></h2>',
     '<h2 class="sec-title reveal r1" id="lidar-title">LIDAR <span class="hl-t">360°</span></h2>')

sub1('class="reveal r2">O LIDAR cria um identificador',
     'class="reveal r2" id="lidar-desc">O LIDAR cria um identificador')

# ── S-OCR ──────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Sensor 02 · Leitura de Placa</p>',
     '<p class="sec-label reveal" id="ocr-label">Sensor 02 · Leitura de Placa</p>')

sub1('<h2 class="sec-title reveal r1">OCR <span class="hl-p">Frontal / Traseira</span></h2>',
     '<h2 class="sec-title reveal r1" id="ocr-title">OCR <span class="hl-p">Frontal / Traseira</span></h2>')

sub1('class="reveal r2">A VIDAR da Adaptive Recognition',
     'class="reveal r2" id="ocr-desc">A VIDAR da Adaptive Recognition')

# ── S-EIXO ─────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Sensor 03 · Classificação de Categoria</p>',
     '<p class="sec-label reveal" id="eixo-label">Sensor 03 · Classificação de Categoria</p>')

sub1('<h2 class="sec-title reveal r1">Câmera de <span class="hl-t">Eixo</span></h2>',
     '<h2 class="sec-title reveal r1" id="eixo-title">Câmera de <span class="hl-t">Eixo</span></h2>')

sub1('class="reveal r2">Sistema compacto de reconhecimento',
     'class="reveal r2" id="eixo-desc">Sistema compacto de reconhecimento')

# ── S-RFID ─────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Sensor 04 · Identificação TAG</p>',
     '<p class="sec-label reveal" id="rfid-label">Sensor 04 · Identificação TAG</p>')

sub1('<h2 class="sec-title reveal r1">Antenas <span class="hl-p">RFID / DSRC</span></h2>',
     '<h2 class="sec-title reveal r1" id="rfid-title">Antenas <span class="hl-p">RFID / DSRC</span></h2>')

sub1('class="reveal r2">Dispositivos que transmitem e recebem',
     'class="reveal r2" id="rfid-desc">Dispositivos que transmitem e recebem')

# ── S-PROC ─────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Arquitetura de Processamento</p>',
     '<p class="sec-label reveal" id="proc-label">Arquitetura de Processamento</p>')

sub1('<h2 class="sec-title reveal r1">Edge <span class="hl-t">·</span> Core</h2>',
     '<h2 class="sec-title reveal r1" id="proc-title">Edge <span class="hl-t">·</span> Core</h2>')

sub1('class="reveal r2">Arquitetura Edge + Core garante',
     'class="reveal r2" id="proc-desc">Arquitetura Edge + Core garante')

# ── S-DASHBOARD ────────────────────────────────────────────
sub1('<p class="sec-label reveal">Interface de Validação</p>',
     '<p class="sec-label reveal" id="dash-label">Interface de Validação</p>')

sub1('<h2 class="sec-title reveal r1" style="margin-bottom:.2rem">Interface de <span class="hl-t">Validação N2</span></h2>',
     '<h2 class="sec-title reveal r1" style="margin-bottom:.2rem" id="dash-title">Interface de <span class="hl-t">Validação N2</span></h2>')

sub1('<p class="sec-desc reveal r2" style="max-width:720px;font-size:.92rem;line-height:1.55">Todas as evidências',
     '<p class="sec-desc reveal r2" style="max-width:720px;font-size:.92rem;line-height:1.55" id="dash-desc">Todas as evidências')

# ── S-N3 ───────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Validação Final</p>',
     '<p class="sec-label reveal" id="n3-label">Validação Final</p>')

sub1('<h2 class="sec-title reveal r1">N3 <span class="hl-t">Trânsito Cobrável</span></h2>',
     '<h2 class="sec-title reveal r1" id="n3-title">N3 <span class="hl-t">Trânsito Cobrável</span></h2>')

sub1('class="reveal r2">Camada final responsável pela consolidação',
     'class="reveal r2" id="n3-desc">Camada final responsável pela consolidação')

# ── S-PLATFORM ─────────────────────────────────────────────
sub1('<p class="sec-label reveal">Arquitetura de Software</p>',
     '<p class="sec-label reveal" id="plat-label">Arquitetura de Software</p>')

sub1('<h2 class="sec-title reveal r1">Plataforma <span class="hl-p">aberta</span> e multi-vendor</h2>',
     '<h2 class="sec-title reveal r1" id="plat-title">Plataforma <span class="hl-p">aberta</span> e multi-vendor</h2>')

sub1('<p class="sec-desc reveal r2">O sistema é desenvolvido com arquitetura API-first',
     '<p class="sec-desc reveal r2" id="plat-desc">O sistema é desenvolvido com arquitetura API-first')

for i, (title, desc) in enumerate([
    ('API-First',                  'Interface aberta para qualquer integração'),
    ('Multi-vendor Nativo',        'Integração com múltiplas marcas de equipamentos'),
    ('Evolução Contínua',          'Novos equipamentos e tecnologias de mercado integram'),
    ('Independência de Fabricante','Zero vendor lock-in por design'),
    ('Longevidade do Sistema',     'Investimento protegido: o sistema evolui'),
    ('Flexibilidade Contratual',   'Facilidade de expansão, atualização'),
], start=1):
    sub1(f'<div class="pc-title">{title}</div><div class="pc-desc">{desc}',
         f'<div class="pc-title" id="plat-c{i}-title">{title}</div><div class="pc-desc" id="plat-c{i}-desc">{desc}')

# ── S-REDUND ───────────────────────────────────────────────
sub1('<p class="sec-label reveal">Redundância Avançada</p>',
     '<p class="sec-label reveal" id="redund-label">Redundância Avançada</p>')

sub1('<h2 class="sec-title reveal r1">Semi-pórtico <span class="hl-p">ativo</span> a 300m</h2>',
     '<h2 class="sec-title reveal r1" id="redund-title">Semi-pórtico <span class="hl-p">ativo</span> a 300m</h2>')

sub1('class="reveal r2">O sistema redundante posicionado a 300 metros',
     'class="reveal r2" id="redund-desc">O sistema redundante posicionado a 300 metros')

# ── S-INTEL ────────────────────────────────────────────────
sub1('<p class="sec-label reveal">Inteligência Operacional</p>',
     '<p class="sec-label reveal" id="intel-label">Inteligência Operacional</p>')

sub1('<h2 class="sec-title reveal r1">Aprendizado de <span class="hl-g">usuário recorrente</span></h2>',
     '<h2 class="sec-title reveal r1" id="intel-title">Aprendizado de <span class="hl-g">usuário recorrente</span></h2>')

sub1('<p class="sec-desc reveal r2">O sistema armazena histórico de passagens',
     '<p class="sec-desc reveal r2" id="intel-desc">O sistema armazena histórico de passagens')

sub1('<div class="tb-title">Histórico por veículo</div><div class="tb-desc">Armazena categoria',
     '<div class="tb-title" id="intel-tb1-title">Histórico por veículo</div><div class="tb-desc" id="intel-tb1-desc">Armazena categoria')

sub1('<div class="tb-title">Validação automática acelerada</div><div class="tb-desc">Veículo já conhecido',
     '<div class="tb-title" id="intel-tb2-title">Validação automática acelerada</div><div class="tb-desc" id="intel-tb2-desc">Veículo já conhecido')

sub1('<div class="tb-title">Alerta por divergência relevante</div><div class="tb-desc">Apenas quando houver',
     '<div class="tb-title" id="intel-tb3-title">Alerta por divergência relevante</div><div class="tb-desc" id="intel-tb3-desc">Apenas quando houver')

sub1('letter-spacing:.12em;color:var(--muted);margin-bottom:1.25rem">Parâmetros de aprendizado</p>',
     'letter-spacing:.12em;color:var(--muted);margin-bottom:1.25rem" id="intel-params-hdr">Parâmetros de aprendizado</p>')

for i, (key, sub) in enumerate([
    ('Categoria',    'do veículo'),
    ('Perfil',       'dimensional'),
    ('Padrão OCR',   'de leitura'),
    ('Consistência', 'entre sensores'),
    ('Comportamento','de passagem'),
    ('Histórico',    'validado anterior'),
], start=1):
    sub1(f'color:var(--green)">{key}</div>\n            <div style="font-size:.72rem;color:var(--muted);margin-top:.3rem">{sub}</div>',
         f'color:var(--green)" id="intel-p{i}-key">{key}</div>\n            <div style="font-size:.72rem;color:var(--muted);margin-top:.3rem" id="intel-p{i}-sub">{sub}</div>')

# ── S-VIDEO ────────────────────────────────────────────────
sub1('<p class="sec-label reveal" style="justify-content:center">Na Prática</p>',
     '<p class="sec-label reveal" style="justify-content:center" id="video-label">Na Prática</p>')

sub1('<h2 class="sec-title reveal r1" style="text-align:center">Sistema em <span class="hl-g">operação real</span></h2>',
     '<h2 class="sec-title reveal r1" style="text-align:center" id="video-title">Sistema em <span class="hl-g">operação real</span></h2>')

sub1('<p class="sec-desc reveal r2" style="text-align:center;margin:.5rem auto 0">Identificação em tempo real',
     '<p class="sec-desc reveal r2" style="text-align:center;margin:.5rem auto 0" id="video-desc">Identificação em tempo real')

# ── S-IMPACT ───────────────────────────────────────────────
sub1('<p class="sec-label reveal" style="justify-content:center">Impacto Operacional</p>',
     '<p class="sec-label reveal" style="justify-content:center" id="impact-label">Impacto Operacional</p>')

sub1('<h2 class="sec-title reveal r1" style="text-align:center;margin:0 auto">Ganhos diretos para a <span class="hl-t">operação</span></h2>',
     '<h2 class="sec-title reveal r1" style="text-align:center;margin:0 auto" id="impact-title">Ganhos diretos para a <span class="hl-t">operação</span></h2>')

for i, (title, tag) in enumerate([
    ('Redução de OPEX',            '↓ Custo Operacional'),
    ('Receita Protegida',          '↑ Taxa de Cobrança'),
    ('Alta Disponibilidade',       '↑ Uptime'),
    ('Conformidade Regulatória',   '↑ Conformidade'),
    ('Longevidade do Investimento','↑ Longevidade'),
    ('Escalabilidade Real',        '↑ Crescimento'),
], start=1):
    sub1(f'<div class="ic-title">{title}</div>',
         f'<div class="ic-title" id="impact-c{i}-title">{title}</div>')
    sub1(f'<span class="ic-tag">{tag}</span>',
         f'<span class="ic-tag" id="impact-c{i}-tag">{tag}</span>')

# ic-desc (unique start of each)
for i, start_text in enumerate([
    'Autovalidação elevada reduz equipe',
    'Redundância ativa e reprocessamento garantem',
    'Edge opera independente do Core',
    'Rastreabilidade completa de cada veículo',
    'Plataforma aberta evolui com novas tecnologias',
    'Replicação para novos pórticos e contratos',
], start=1):
    sub1(f'<div class="ic-desc">{start_text}',
         f'<div class="ic-desc" id="impact-c{i}-desc">{start_text}')

# ── S-END ──────────────────────────────────────────────────
sub1('<span class="end-eyebrow reveal">Free Flow</span>',
     '<span class="end-eyebrow reveal" id="end-eyebrow">Free Flow</span>')

sub1('<h2 class="end-title reveal r1">Não mais um sistema MLFF.',
     '<h2 class="end-title reveal r1" id="end-title">Não mais um sistema MLFF.')

sub1('<div class="end-tagline">Inteligência <span>que move.</span></div>',
     '<div class="end-tagline" id="end-tagline">Inteligência <span>que move.</span></div>')

sub1('<p class="foot">AIVX TECNOLOGIA · MULTI LANE FREE FLOW PLATFORM</p>',
     '<p class="foot" id="end-foot">AIVX TECNOLOGIA · MULTI LANE FREE FLOW PLATFORM</p>')

# ── LANG-SWITCHER CSS ──────────────────────────────────────
LANG_CSS = """
/* ── LANG SWITCHER ── */
#lang-switcher {
  position:fixed; bottom:24px; right:24px; z-index:9999;
  display:flex; gap:6px;
}
.lang-btn {
  background:rgba(255,255,255,.07); border:1px solid rgba(255,255,255,.15);
  color:rgba(255,255,255,.5); font-family:inherit; font-size:11px;
  font-weight:700; letter-spacing:.1em; text-transform:uppercase;
  padding:6px 12px; border-radius:6px; cursor:pointer;
  transition:all .25s;
}
.lang-btn:hover { background:rgba(116,96,255,.2); border-color:rgba(116,96,255,.5); color:#fff; }
.lang-btn.active { background:rgba(116,96,255,.25); border-color:#7460FF; color:#fff; }
"""
c = c.replace('</style>', LANG_CSS + '\n</style>', 1)

# ── LANG-SWITCHER DIV ──────────────────────────────────────
c = c.replace('<body>', '<body>\n\n<div id="lang-switcher"></div>\n', 1)

# ── INJETAR i18n.js ────────────────────────────────────────
c = c.replace('</body>', '\n<script src="js/i18n.js"></script>\n</body>', 1)

with open(DEST, 'w', encoding='utf-8') as f:
    f.write(c)

print(f'OK — {DEST}')
print(f'Tamanho: {len(c):,} chars')
