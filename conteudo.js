/**
 * Conteúdo Curricular Unificado - 9º Ano Ciências
 * 2º Trimestre (Física e Química) & 3º Trimestre (Biologia, Genética e Evolução)
 */

const GLOSSARIO = {
    "perturbações": "Alterações temporárias no estado de equilíbrio de um meio.",
    "vácuo": "Região do espaço onde não existe matéria (ou a pressão é extremamente baixa).",
    "Hertz": "Unidade de medida de frequência (Hz) que equivale a um ciclo por segundo.",
    "Eco": "Fenômeno de reflexão do som onde a onda bate num obstáculo e retorna ao emissor de forma distinguível.",
    "espectro": "Conjunto de todas as frequências de ondas eletromagnéticas organizadas por energia.",
    "fótons": "Partículas elementares que compõem a luz e carregam energia eletromagnética.",
    "refração": "Fenômeno que ocorre quando a luz muda de meio de propagação, alterando sua velocidade.",
    "amplitude": "A altura máxima de uma onda em relação ao seu ponto de repouso. No som, determina o volume.",
    "comprimento de onda": "A distância física entre duas cristas consecutivas de uma onda.",
    "decibéis": "Unidade usada para medir a intensidade ou volume de um som (dB).",
    "retina": "Camada no fundo do olho humano que funciona como uma tela de projeção sensível à luz.",
    "cristalino": "Lente natural do olho humano que muda de forma para focar a imagem.",
    "ionizante": "Tipo de radiação com energia suficiente para arrancar elétrons dos átomos (ex: Raios-X).",
    "infravermelho": "Tipo de radiação eletromagnética invisível associada à emissão de calor.",
    "frequência": "Número de ciclos (oscilações completas) de uma onda por segundo, medido em Hertz (Hz).",
    "propagação": "Movimento de uma onda através de um meio ou do espaço.",
    "ondas mecânicas": "Ondas que precisam de um meio material (sólido, líquido ou gasoso) para se propagar.",
    "ondas eletromagnéticas": "Ondas que podem se propagar no vácuo e em meios materiais, formadas por campos elétricos e magnéticos oscilantes.",
    "longitudinais": "Ondas cuja vibração ocorre na mesma direção da propagação (ex: som).",
    "transversais": "Ondas cuja vibração ocorre perpendicularmente à direção de propagação (ex: luz).",
    "reflexão": "Fenômeno em que uma onda volta ao meio original após encontrar uma superfície.",
    "difração": "Desvio sofrido por uma onda ao contornar obstáculos ou passar por aberturas.",
    "interferência": "Encontro de duas ou mais ondas que resulta numa onda de amplitude diferente.",
    "refrangibilidade": "Capacidade de um meio de refratar a luz, relacionada ao seu índice de refração.",
    "índice de refração": "Medida da redução da velocidade da luz ao passar de um meio para outro.",
    "miopia": "Defeito visual em que a imagem se forma antes da retina; corrigida com lentes divergentes.",
    "hipermetropia": "Defeito visual em que a imagem se forma atrás da retina; corrigida com lentes convergentes.",
    "lente convergente": "Lente que aproxima raios de luz paralelos a um ponto focal (mais espessa no centro).",
    "lente divergente": "Lente que afasta raios de luz paralelos (mais fina no centro).",
    "espectro eletromagnético": "Conjunto de todas as ondas eletromagnéticas organizadas por frequência e energia.",
    "radiação ultravioleta": "Radiação eletromagnética com frequência maior que a luz visível, pode causar queimaduras.",
    "radiação ionizante": "Radiação com energia suficiente para remover elétrons dos átomos, podendo causar danos celulares.",
    "número atômico": "Quantidade de prótons no núcleo de um átomo, que define o elemento químico.",
    "tabela periódica": "Organização dos elementos químicos em ordem crescente de número atômico.",
    "átomo": "A menor partícula de um elemento químico que mantém as propriedades desse elemento.",
    "molécula": "Conjunto de dois ou mais átomos ligados quimicamente.",
    "ácido": "Substância que libera íons H+ em solução aquosa, com sabor azedo.",
    "base": "Substância que libera íons OH- em solução aquosa, também chamada de hidróxido.",
    "óxido": "Composto binário formado por um elemento químico e o oxigênio.",
    "sal": "Composto formado pela reação de neutralização entre um ácido e uma base.",
    "prova Paraná": "Avaliação externa do estado do Paraná que verifica o aprendizado dos estudantes.",
    "núcleo": "Estrutura presente em células eucariontes que abriga o material genético e coordena as atividades celulares.",
    "carioteca": "Envoltório ou membrana nuclear que separa o material genético do citoplasma, dotada de poros.",
    "envoltório nuclear": "Membrana dupla com poros que delimita o núcleo celular nas células eucariontes.",
    "nucleoplasma": "Líquido viscoso no interior do núcleo que preenche o espaço e sustenta o nucléolo e a cromatina.",
    "nucléolo": "Região densa dentro do núcleo responsável pela síntese de RNA ribossômico e formação de ribossomos.",
    "cromatina": "Complexo de DNA associado a proteínas histonas que se encontra descondensado no núcleo durante a intérfase.",
    "cromossomo": "Estrutura filamentosa altamente condensada formada por DNA e proteínas, visível durante a divisão celular.",
    "cromossomos homólogos": "Pares de cromossomos semelhantes em tamanho e forma, um herdado da mãe e outro do pai, que contêm genes para as mesmas características.",
    "DNA": "Ácido desoxirribonucleico, molécula em dupla hélice que armazena todas as instruções genéticas dos seres vivos.",
    "RNA": "Ácido ribonucleico, molécula que atua na transferência de informações do DNA para a síntese de proteínas.",
    "nucleotídeos": "Unidades fundamentais do DNA e RNA, compostas por um grupo fosfato, um açúcar (pentose) e uma base nitrogenada.",
    "bases nitrogenadas": "Componentes dos nucleotídeos (Adenina, Timina, Citosina e Guanina no DNA) cujo pareamento específico (A-T e C-G) forma os degraus da hélice genética.",
    "gene": "Segmento específico da fita de DNA que contém as instruções para a produção de uma proteína ou característica.",
    "alelo": "Cada uma das formas alternativas de um mesmo gene que determinam variações de uma mesma característica.",
    "genótipo": "Conjunto de alelos ou constituição genética herdada por um indivíduo (ex: AA, Aa, aa).",
    "fenótipo": "Características físicas, bioquímicas ou comportamentais observáveis de um indivíduo, resultantes da interação entre o genótipo e o ambiente.",
    "homozigoto": "Indivíduo que possui dois alelos idênticos para um determinado gene (ex: AA ou aa), também chamado de puro.",
    "heterozigoto": "Indivíduo que possui dois alelos diferentes para o mesmo gene (ex: Aa), também chamado de híbrido.",
    "dominante": "Alelo que expressa seu fenótipo mesmo na presença de outro diferente (em dose simples, Aa, ou dupla, AA).",
    "recessivo": "Alelo que só manifesta seu fenótipo quando em dose dupla (homozigose recessiva, aa).",
    "células somáticas": "Células que compõem os tecidos e órgãos do corpo (diploides), com exceção dos gametas reprodutivos.",
    "diploide": "Célula (2n) que contém pares de cromossomos homólogos (no ser humano, 46 cromossomos em 23 pares).",
    "haploide": "Célula (n) que possui apenas um conjunto de cromossomos desemparelhados (no ser humano, 23 cromossomos nos gametas).",
    "mitose": "Divisão celular equacional em que uma célula-mãe diploide gera duas células-filhas geneticamente idênticas, essencial para crescimento e cicatrização.",
    "meiose": "Divisão celular reducional em que uma célula diploide gera quatro células-filhas haploides geneticamente variadas, responsável pela formação dos gametas.",
    "crossing-over": "Permutação ou troca de pedaços entre cromossomos homólogos durante a Meiose I, gerando novas combinações de alelos e grande variabilidade genética.",
    "gametas": "Células sexuais haploides (espermatozoide e óvulo) responsáveis pela transmissão do material genético na reprodução sexuada.",
    "hereditariedade": "Fenômeno biológico de transmissão de características genéticas de geração para geração através da reprodução.",
    "Quadro de Punnett": "Diagrama em grade criado pelo geneticista Reginald Punnett para calcular probabilidades de cruzamentos genéticos entre gametas parentais.",
    "organismo transgênico": "Ser vivo que recebeu e integrou ao seu genoma um ou mais genes provenientes de outra espécie distinta.",
    "CRISPR": "Tecnologia molecular de edição genética precisa que funciona como uma 'tesoura molecular' guiada para cortar e alterar trechos específicos do DNA.",
    "fóssil": "Restos petrificados ou vestígios preservados (como ossos, dentes, pegadas ou âmbar) de organismos que viveram no passado geológico.",
    "órgãos homólogos": "Estruturas em espécies distintas que compartilham a mesma origem embrionária e ancestralidade comum, mesmo tendo funções diferentes (ex: braço humano e asa de morcego).",
    "órgãos análogos": "Estruturas que realizam funções semelhantes em ambientes parecidos, mas têm origens embrionárias e ancestrais completamente distintos (ex: asa de ave e asa de inseto).",
    "fixismo": "Ideia antiga que defendia que as espécies biológicas foram criadas prontas e imutáveis desde a origem dos tempos.",
    "Lamarckismo": "Primeira teoria evolutiva proposta por Jean-Baptiste Lamarck, baseada na Lei do Uso e Desuso e na Lei da Transmissão dos Caracteres Adquiridos.",
    "Darwinismo": "Teoria da evolução por Seleção Natural proposta por Charles Darwin, em que o ambiente seleciona os indivíduos com variações pré-existentes mais adaptadas.",
    "seleção natural": "Processo evolutivo no qual indivíduos mais adaptados ao ambiente têm maiores chances de sobreviver e deixar descendentes férteis.",
    "Teoria Sintética da Evolução": "Neodarwinismo: união moderna entre a Seleção Natural de Darwin e a Genética mendeliana e molecular (mutação e recombinação).",
    "mutação": "Alteração espontânea ou induzida na sequência de nucleotídeos do DNA, sendo a fonte primária de novos alelos na evolução.",
    "especiação": "Processo biológico e geológico pelo qual novas espécies biológicas se originam a partir de uma população ancestral comum.",
    "isolamento geográfico": "Separação física de populações por barreiras geográficas (rios, montanhas, oceanos) que impede o fluxo gênico entre elas.",
    "isolamento reprodutivo": "Incapacidade definitiva de membros de duas populações divergentes cruzarem e produzirem descendentes férteis, consolidando a especiação.",
    "Unidades de Conservação": "Áreas naturais legalmente instituídas pelo poder público (SNUC) com objetivos de preservação, conservação e manejo sustentável da biodiversidade.",
    "Proteção Integral": "Categoria de Unidade de Conservação voltada exclusivamente à preservação da natureza, onde só é permitido o uso indireto (pesquisa científica e turismo controlado).",
    "Uso Sustentável": "Categoria de Unidade de Conservação que permite a presença humana e a exploração responsável de recursos naturais por comunidades tradicionais.",
    "sustentabilidade": "Capacidade de suprir as necessidades do presente sem comprometer a capacidade das gerações futuras de suprirem suas próprias necessidades."
};

const lessonsData2Tri = [
    {
        "id": "17",
        "titulo": "Aula 17 - Introdução às Ondas",
        "arquivo_origem": "9_301___9o_ano_aula_17_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O que são Ondas?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Na Física, ondas são perturbações que se propagam pelo espaço, sendo capazes de **transportar energia sem transportar matéria**. É graças às ondas que conseguimos ouvir sons, enxergar cores e usar a internet via Wi-Fi."
            },
            {
                "tipo": "subtitulo",
                "texto": "Classificação quanto à Natureza"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Ondas Mecânicas",
                        "texto": "Necessitam de um meio material (sólido, líquido ou gasoso) para se propagar. Exemplo clássico: o som não se propaga no vácuo do espaço."
                    },
                    {
                        "titulo": "Ondas Eletromagnéticas",
                        "texto": "Geradas por processos atômicos, podem se propagar tanto em meios materiais quanto no vácuo. Exemplos: Luz, Wi-Fi, Micro-ondas, Raios-X."
                    }
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula17_comparacao_ondas.svg",
                "alt": "Comparação entre Onda Mecânica (Água) e Eletromagnética (Luz)",
                "legenda": "Ondas mecânicas necessitam de um meio, enquanto ondas eletromagnéticas se propagam até no vácuo."
            },
            {
                "tipo": "subtitulo",
                "texto": "Classificação quanto à Propagação"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Longitudinais:** A direção de vibração da onda é paralela à sua direção de propagação. (Ex: O som).",
                    "**Transversais:** A direção de vibração é perpendicular à direção de propagação. (Ex: Ondas do mar, Luz)."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Se uma onda no mar viaja da esquerda para a direita, mas a água apenas sobe e desce, essa onda é longitudinal ou transversal?",
                "opcoes": [
                    "Longitudinal",
                    "Transversal"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Como a vibração (sobe e desce) é perpendicular à propagação (esquerda/direita), ela é transversal.",
                "feedback_incorreto": "Incorreto. Releia a definição: longitudinal é quando a vibração ocorre na MESMA direção da propagação."
            },
            {
                "tipo": "subtitulo",
                "texto": "Principais Fenômenos Ondulatórios"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Reflexão:** A onda bate em um obstáculo e retorna ao meio original (Ex: o Eco).",
                    "**Refração:** A onda muda de meio de propagação, alterando sua velocidade e propriedades.",
                    "**Difração:** Capacidade incrível da onda de contornar obstáculos (Ex: ouvir alguém falando atrás de um muro).",
                    "**Dispersão:** Separação das ondas por suas frequências ao mudar de meio (Ex: o arco-íris).",
                    "**Ressonância:** Aumento drástico da amplitude quando duas ondas vibram na mesma frequência natural."
                ]
            },
            {
                "tipo": "quiz",
                "texto": "Teste seus conhecimentos!",
                "link": "#quiz-em-breve"
            }
        ],
        "bloqueada": false
    },
    {
        "id": "18",
        "titulo": "Aula 18 - Elementos das Ondas",
        "arquivo_origem": "9_301___9o_ano_aula_18_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Grandezas Físicas das Ondas"
            },
            {
                "tipo": "paragrafo",
                "texto": "Para diferenciar e entender os fenômenos de uma onda, precisamos analisar suas propriedades físicas (seus elementos). O formato clássico de uma onda transversal nos ajuda a visualizar essas medidas."
            },
            {
                "tipo": "diagrama",
                "componente": "onda-interativa"
            },
            {
                "tipo": "subtitulo",
                "texto": "Elementos Essenciais"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Cristas e Vales:** A crista é o ponto mais alto (ou de maior pressão) da onda. O vale é o ponto mais baixo (menor pressão).",
                    "**Amplitude (A):** Mede a distância entre o ponto de equilíbrio e a crista (ou vale). Está diretamente ligada à **potência** da onda. Em ondas sonoras, aumentar o volume significa aumentar a amplitude.",
                    "**Comprimento de Onda (λ - Lambda):** É a distância exata entre duas cristas consecutivas (ou dois vales). No caso da luz, o comprimento define a cor que enxergamos.",
                    "**Frequência (f):** Mede o número de cristas que passam por um ponto a cada segundo. Sua unidade é o Hertz (Hz). Quanto maior a frequência, maior é a **energia** transportada.",
                    "**Velocidade de Propagação (v):** É a rapidez com que a onda viaja pelo meio. O som no ar, por exemplo, viaja a cerca de 340 m/s."
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Cálculo da Velocidade"
            },
            {
                "tipo": "paragrafo",
                "texto": "Em meios homogêneos, a velocidade da onda é constante e pode ser calculada pela equação fundamental da ondulatória: **v = λ × f** (Velocidade = Comprimento de Onda multiplicado pela Frequência)."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Ao aumentar o volume do rádio, qual elemento da onda sonora você está aumentando?",
                "opcoes": [
                    "Frequência",
                    "Amplitude",
                    "Comprimento de onda"
                ],
                "resposta": 1,
                "feedback_correto": "Exato! O volume do som está ligado à amplitude (energia/potência) da onda sonora.",
                "feedback_incorreto": "Não é isso. Frequência altera a nota (grave/agudo), enquanto o volume altera a Amplitude."
            },
            {
                "tipo": "quiz",
                "texto": "Teste seus conhecimentos!",
                "link": "#quiz-em-breve"
            }
        ],
        "bloqueada": false
    },
    {
        "id": "19",
        "titulo": "Aula 19 - Acústica: Ondas Sonoras",
        "arquivo_origem": "9_301___9o_ano_aula_19_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Natureza do Som"
            },
            {
                "tipo": "paragrafo",
                "texto": "A Acústica é a área da Física que estuda o som. Fisicamente, o **som é uma onda mecânica longitudinal**, ou seja, ele precisa de um meio material (ar, água, sólidos) para se propagar e vibra na mesma direção em que avança."
            },
            {
                "tipo": "subtitulo",
                "texto": "Espectro Sonoro"
            },
            {
                "tipo": "paragrafo",
                "texto": "Nem todas as ondas mecânicas longitudinais são consideradas 'sons' para nós. Apenas aquelas que o ouvido humano consegue perceber recebem esse nome. O espectro divide-se pela **frequência**:"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Infrassons (< 20 Hz)",
                        "texto": "Frequências baixas e comprimentos de onda grandes (≥ 17 m). Não ouvimos. Capazes de viajar longas distâncias. Usados na comunicação de elefantes e baleias, e na detecção de terremotos."
                    },
                    {
                        "titulo": "Sons Audíveis (20 a 20.000 Hz)",
                        "texto": "Faixa de frequências capaz de vibrar os tímpanos humanos. Inclui a nossa voz, músicas e ruídos do dia a dia."
                    },
                    {
                        "titulo": "Ultrassons (> 20.000 Hz)",
                        "texto": "Frequências altíssimas não percebidas por humanos. Usados para ecolocalização por morcegos e golfinhos, ou em tecnologias médicas (ultrassonografia) e sonares."
                    }
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula19_espectro_sonoro.svg",
                "alt": "Espectro sonoro ilustrando faixas de Infrassom, Som Audível e Ultrassom.",
                "legenda": "O ser humano ouve entre 20 Hz e 20.000 Hz. Animais como elefantes ouvem infrassons, e morcegos, ultrassons."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Por que explosões no espaço sideral deveriam ser silenciosas em filmes de ficção científica?",
                "opcoes": [
                    "Porque a luz viaja mais rápido que o som.",
                    "Porque o espaço é um vácuo e o som é uma onda mecânica."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! Sendo uma onda mecânica, o som precisa de matéria para vibrar, o que não existe no vácuo.",
                "feedback_incorreto": "Errado. O motivo correto é que o som é uma onda mecânica e exige um meio material (que não existe no espaço)."
            },
            {
                "tipo": "quiz",
                "texto": "Teste seus conhecimentos!",
                "link": "#quiz-em-breve"
            }
        ],
        "bloqueada": false
    },
    {
        "id": "20",
        "titulo": "Aula 20 - Propriedades do Som",
        "arquivo_origem": "9_301___9o_ano_aula_20_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Como nosso ouvido diferencia os sons?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Por que conseguimos reconhecer a voz de um amigo em uma multidão ou diferenciar o som de um violão do som de um piano? Isso se deve a três propriedades físicas fundamentais das ondas sonoras:"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Intensidade (Volume):** Relacionada à **amplitude** da onda. Um som forte tem grande amplitude e alta potência (medida em Decibéis - dB). Ruídos acima de 75 dB requerem uso de proteção auricular.",
                    "**Altura (Grave ou Agudo):** Relacionada à **frequência** da onda. Sons baixos/graves têm menor frequência. Sons altos/agudos têm maior frequência. Na música, a frequência define o 'tom' ou a nota musical (Dó, Ré, Mi...).",
                    "**Timbre (Formato da onda):** É a 'identidade' da fonte sonora. Mesmo que uma flauta e um violino toquem exatamente a mesma nota na mesma altura e intensidade, o formato da onda de cada instrumento é único."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula20_timbre_graficos.svg",
                "alt": "Comparação de formatos de onda (Timbre)",
                "legenda": "Diferentes fontes sonoras produzem ondas com formatos (timbres) diferentes, mesmo na mesma frequência."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Um som grave e um som agudo se diferenciam principalmente por qual qualidade fisiológica?",
                "opcoes": [
                    "Altura (Frequência)",
                    "Intensidade (Amplitude)",
                    "Timbre (Formato)"
                ],
                "resposta": 0,
                "feedback_correto": "Certo! O som agudo tem alta frequência, e o grave tem baixa frequência. Na física, chamamos isso de 'Altura' do som.",
                "feedback_incorreto": "Incorreto. A intensidade muda o volume; o timbre diferencia as vozes. O grave e o agudo dependem da Altura (frequência)."
            },
            {
                "tipo": "quiz",
                "texto": "Teste seus conhecimentos!",
                "link": "#quiz-em-breve"
            }
        ],
        "bloqueada": false
    },
    {
        "id": "21",
        "titulo": "Aula 21 - Natureza da Luz",
        "arquivo_origem": "9_301___9o_ano_aula_21_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O que é a luz ao longo da História?"
            },
            {
                "tipo": "paragrafo",
                "texto": "A compreensão do que é a luz passou por intensos debates na Ciência. Na Grécia, Pitágoras achava que raios saíam dos olhos. Séculos depois, dois gênios propuseram visões opostas:"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Teoria Corpuscular (Newton)",
                        "texto": "A luz é um feixe de **partículas** minúsculas e extremamente rápidas."
                    },
                    {
                        "titulo": "Teoria Ondulatória (Huygens)",
                        "texto": "A luz é uma **onda** ou vibração, semelhante ao som."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "A Solução e Novos Problemas"
            },
            {
                "tipo": "paragrafo",
                "texto": "O experimento de Young provou que a luz sofria difração (uma propriedade exclusiva das ondas). Mas para o som viajar, precisava de ar. E a luz no vácuo? Maxwell descobriu matematicamente que a luz é uma **onda eletromagnética**, que não precisa de meio material."
            },
            {
                "tipo": "subtitulo",
                "texto": "A Dualidade Onda-Partícula"
            },
            {
                "tipo": "paragrafo",
                "texto": "Albert Einstein, para explicar o efeito fotoelétrico, provou que a luz tem 'fótons' (partículas). A ciência moderna aceitou o **Princípio da Dualidade**: a luz pode se comportar tanto como onda quanto como partícula, dependendo do experimento."
            },
            {
                "tipo": "imagem",
                "src": "img/aula21_luz.png",
                "alt": "Dualidade onda-partícula da luz",
                "legenda": "A luz possui uma natureza dupla: comporta-se como onda eletromagnética e como feixe de partículas (fótons)."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "A luz visível é apenas uma pequena fração do quê?",
                "opcoes": [
                    "Do som longitudinal",
                    "Do espectro eletromagnético"
                ],
                "resposta": 1,
                "feedback_correto": "Isso mesmo! O espectro eletromagnético inclui do rádio aos raios gama, sendo a luz visível uma ínfima parte.",
                "feedback_incorreto": "Incorreto. A luz não tem relação com o som, mas sim com o espectro eletromagnético."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "22",
        "titulo": "Aula 22 - Propriedades da Luz",
        "arquivo_origem": "9_301___9o_ano_aula_22_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Fontes Luminosas"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Primárias (Luminosos)",
                        "texto": "Possuem luz própria. Ex: Sol, lâmpadas acesas, velas."
                    },
                    {
                        "titulo": "Secundárias (Iluminados)",
                        "texto": "Apenas refletem a luz que recebem. Ex: A maioria dos objetos que vemos, a Lua."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Propagação e Raios"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Linha Reta:** A luz sempre viaja em linha reta no espaço (por isso existem sombras).",
                    "**Independência:** Se dois raios se cruzam (como feixes de laser em shows), um não interfere no outro.",
                    "**Reversibilidade:** O caminho de ida é igual ao de volta. Se você vê uma pessoa pelo retrovisor, ela pode ver você.",
                    "**Velocidade Máxima:** A luz é a coisa mais rápida do universo, viajando a incríveis 300.000 km/s no vácuo."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula22_laser.png",
                "alt": "Feixes de laser coloridos propagando-se em linha reta e se cruzando",
                "legenda": "Propagação retilínea e independência dos raios de luz: os feixes não interferem uns nos outros ao se cruzarem."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "A lua não produz luz própria, ela apenas reflete a luz do Sol. Como a classificamos?",
                "opcoes": [
                    "Fonte primária (corpo luminoso)",
                    "Fonte secundária (corpo iluminado)"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Por não gerar sua própria energia luminosa, ela é uma fonte secundária.",
                "feedback_incorreto": "Incorreto. A Lua reflete a luz solar, portanto é um corpo iluminado (fonte secundária)."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "23",
        "titulo": "Aula 23 - Luz e Cores",
        "arquivo_origem": "9_301___9o_ano_aula_23_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Cores Primárias"
            },
            {
                "tipo": "paragrafo",
                "texto": "Diferente das tintas, as cores primárias **da luz** são Vermelho (Red), Verde (Green) e Azul (Blue) - formando o sistema **RGB** usado em telas. Já o sistema de impressão usa o **CMYK** (Ciano, Magenta, Amarelo e Preto)."
            },
            {
                "tipo": "subtitulo",
                "texto": "A Cor dos Objetos"
            },
            {
                "tipo": "paragrafo",
                "texto": "Quando a luz branca incide sobre um objeto, a cor que enxergamos é a única cor que ele **reflete** (ele absorve as outras). Uma maçã vermelha absorve tudo, menos a luz vermelha. O preto é a absorção de todas as cores; o branco é a reflexão de todas."
            },
            {
                "tipo": "subtitulo",
                "texto": "Espelhos"
            },
            {
                "tipo": "paragrafo",
                "texto": "Se a superfície for incrivelmente polida (refletindo mais de 90% da luz), ela forma um espelho. Eles podem ser **planos** (como os de estética) ou **esféricos/curvos** (retrovisores, espelhos de maquiagem e segurança)."
            },
            {
                "tipo": "imagem",
                "src": "img/aula23_espelhos.svg",
                "alt": "Ilustração de reflexão em espelho plano",
                "legenda": "Reflexão da luz."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Se combinarmos luz Vermelha (Red), Verde (Green) e Azul (Blue) com a mesma intensidade, qual cor veremos?",
                "opcoes": [
                    "Preto",
                    "Branco",
                    "Marrom"
                ],
                "resposta": 1,
                "feedback_correto": "Excelente! O modelo aditivo (luz) soma todas as cores do espectro visível para formar a luz branca.",
                "feedback_incorreto": "Incorreto. Você pensou em tintas (modelo subtrativo). Com LUZES, a soma total gera o branco!"
            }
        ],
        "bloqueada": false
    },
    {
        "id": "24",
        "titulo": "Aula 24 - Reflexão",
        "arquivo_origem": "9_301___9o_ano_aula_24_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Reflexão do Som"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "O Eco",
                        "texto": "Ocorre quando o obstáculo está a **mais de 17 metros**. O som refletido demora mais de 0,1s para retornar, permitindo ouvir o som batendo e voltando nitidamente."
                    },
                    {
                        "titulo": "A Reverberação",
                        "texto": "Ocorre em ambientes menores (salas, galpões). O som sofre múltiplas reflexões rápidas, prolongando-se no ambiente (muito controlado em cinemas e teatros)."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Imagens Virtuais e Reais (Espelhos)"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Imagem Virtual:** Aquela que você vê dentro do espelho, ela está sempre **direita** (em pé).",
                    "**Imagem Real:** Aquela que pode ser projetada fora do espelho (em uma tela/parede) e está sempre **invertida** (de ponta-cabeça). Uma forma fácil de saber é que toda imagem de ponta-cabeça é real."
                ]
            },
            {
                "tipo": "diagrama",
                "componente": "reflexao-simples"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual a principal diferença entre Eco e Reverberação?",
                "opcoes": [
                    "O Eco é a reflexão do som onde distinguimos o som original do refletido; na reverberação, os sons se misturam.",
                    "A reverberação só ocorre no vácuo."
                ],
                "resposta": 0,
                "feedback_correto": "Exato! No Eco, você percebe duas falas separadas (precisa estar a mais de 17m). Na reverberação, o som apenas se alonga.",
                "feedback_incorreto": "Nada disso! Ambos precisam de meios materiais. A diferença está na distância da parede que cria ou mistura os sons refletidos."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "25",
        "titulo": "Aula 25 - Refração",
        "arquivo_origem": "9_301___9o_ano_aula_25_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O que é Refração?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Acontece quando uma onda muda de meio de propagação (ex: sai do ar e entra na água). Isso faz com que a onda altere sua **velocidade**."
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Refração da Luz:** Quando entra num meio mais denso (água, vidro), a velocidade da luz **diminui**. Isso causa um 'desvio' na direção. É por isso que um lápis parece quebrado num copo d'água ou que o fundo da piscina parece mais raso.",
                    "**Refração do Som:** Ao contrário da luz, quando o som passa para um meio mais denso ou sólido (água, metais), sua velocidade **aumenta** consideravelmente (fica de 4 a 14 vezes mais rápido que no ar)."
                ]
            },
            {
                "tipo": "diagrama",
                "componente": "reflexao-refracao"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Quando um raio de luz passa do ar para a água e muda de direção, qual fenômeno está acontecendo?",
                "opcoes": [
                    "Reflexão",
                    "Refração"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! A refração é a mudança de velocidade da luz ao trocar de meio, o que geralmente entorta o raio.",
                "feedback_incorreto": "Incorreto. Se ele batesse e voltasse, seria reflexão. Ao passar para o outro meio mudando de direção, é refração."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "26",
        "titulo": "Aula 26 - Lentes",
        "arquivo_origem": "9_301___9o_ano_aula_26_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Aplicações da Refração"
            },
            {
                "tipo": "paragrafo",
                "texto": "Lentes são aparelhos ópticos (usados em óculos, câmeras, telescópios) que utilizam a refração para desviar a direção da luz. Dependendo de seu formato (bordas grossas ou finas), dividem-se em:"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Lentes Convergentes",
                        "texto": "Desviam os raios de luz concentrando-os em um único ponto (o **foco**). Podem gerar tanto imagens reais quanto virtuais."
                    },
                    {
                        "titulo": "Lentes Divergentes",
                        "texto": "Espalham os raios de luz ao invés de focá-los. Elas geram **apenas** imagens virtuais (direita e reduzida)."
                    }
                ]
            },
            {
                "tipo": "diagrama",
                "componente": "tipos-lentes"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "A lupa (lente de aumento) é um exemplo prático de qual tipo de lente?",
                "opcoes": [
                    "Convergente",
                    "Divergente"
                ],
                "resposta": 0,
                "feedback_correto": "Isso aí! A lente convergente junta os raios de luz para formar uma imagem virtual e ampliada quando o objeto está perto.",
                "feedback_incorreto": "Errado. Uma lente divergente espalha os raios e produz imagens menores. A lupa é uma lente Convergente."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "27",
        "titulo": "Aula 27 - Óptica da Visão: Olho Humano",
        "arquivo_origem": "9_301___9o_ano_aula_27_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Como funciona o Olho Humano?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Nossos olhos funcionam de maneira muito semelhante a uma câmara escura de uma câmera fotográfica. A luz passa por várias estruturas antes de virar informação para o cérebro:"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Íris:** É a parte colorida do olho, um músculo que controla a quantidade de luz que entra.",
                    "**Pupila:** É o orifício (buraco) no centro da íris. Ela dilata no escuro e contrai na luz.",
                    "**Córnea:** Lente externa transparente que converge a luz para dentro do olho.",
                    "**Cristalino:** Lente interna regulável que \"foca\" a imagem exatamente na retina.",
                    "**Retina:** A tela do fundo do olho onde a imagem se forma."
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Sensores Fotossensíveis e o Cérebro"
            },
            {
                "tipo": "paragrafo",
                "texto": "Na retina, temos dois tipos de células especiais: os **Bastonetes** (que percebem preto, branco e luminosidade) e os **Cones** (que identificam as cores, e cuja falha causa o Daltonismo). Eles mandam a imagem para o cérebro através do nervo óptico. E um detalhe incrível: a imagem formada na nossa retina é **invertida** (de ponta-cabeça), mas o nosso cérebro processa e desvira a imagem em tempo real!"
            },
            {
                "tipo": "imagem",
                "src": "img/aula27_olho.svg",
                "alt": "Diagrama esquemático da anatomia do olho humano",
                "legenda": "Anatomia do olho humano, destacando a córnea, o cristalino (lente) e a retina onde a imagem é formada."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "O cristalino humano funciona como qual tipo de lente?",
                "opcoes": [
                    "Divergente",
                    "Convergente"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Ele converge os raios de luz que vêm de fora para convergir num ponto preciso na retina.",
                "feedback_incorreto": "Incorreto. O cristalino precisa juntar (convergir) a luz na retina, logo é uma lente convergente."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "28",
        "titulo": "Aula 28 - Defeitos da Visão",
        "arquivo_origem": "9_301___9o_ano_aula_28_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Principais Defeitos de Refração"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Miopia",
                        "texto": "Dificuldade para enxergar de **longe**. O olho é muito alongado e a imagem se forma *antes* da retina. Correção: Lentes Divergentes."
                    },
                    {
                        "titulo": "Hipermetropia",
                        "texto": "Dificuldade para enxergar de **perto**. O olho é mais curto e a imagem se forma *depois* da retina. Correção: Lentes Convergentes."
                    }
                ]
            },
            {
                "tipo": "paragrafo",
                "texto": "Além desses, há o **Astigmatismo**, que causa visão embaçada (tanto perto quanto longe) por um formato irregular na córnea, corrigido com lentes cilíndricas."
            },
            {
                "tipo": "subtitulo",
                "texto": "Problemas Associados à Idade e Saúde"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Presbiopia (Vista Cansada):** Dificuldade natural de focar de perto que surge após os 40 anos, pelo enrijecimento do cristalino.",
                    "**Catarata:** O cristalino fica opaco (perde a transparência). Resolvido com cirurgia.",
                    "**Glaucoma:** Aumento da pressão do olho que danifica o nervo óptico. Doença perigosa e silenciosa, principal causa de cegueira irreversível.",
                    "**Olho Seco:** Falta de lubrificação pelas lágrimas, muito comum hoje pelo uso excessivo de telas sem piscar adequadamente."
                ]
            },
            {
                "tipo": "diagrama",
                "componente": "defeitos-visao"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Pessoas com miopia têm dificuldade de enxergar de longe. Qual tipo de lente de óculos elas precisam usar?",
                "opcoes": [
                    "Divergente",
                    "Convergente"
                ],
                "resposta": 0,
                "feedback_correto": "Exatamente! O olho míope converge a luz antes da retina, então precisamos de uma lente divergente para espalhar um pouco o raio antes dele entrar no olho.",
                "feedback_incorreto": "Incorreto. A miopia ocorre porque o olho converge rápido demais; precisamos de uma lente Divergente para corrigir isso."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "29",
        "titulo": "Aula 29 - Ondas Eletromagnéticas",
        "arquivo_origem": "9_301___9o_ano_aula_29_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Espectro Eletromagnético"
            },
            {
                "tipo": "paragrafo",
                "texto": "Ondas eletromagnéticas, teorizadas por Maxwell, são formadas por oscilações de campos elétricos e magnéticos que viajam no vácuo. O conjunto de todas essas ondas, organizadas por frequência (energia), é chamado de **Espectro Eletromagnético**."
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Não Ionizantes (Baixa Energia)",
                        "texto": "Não alteram os átomos das nossas células. Incluem ondas de rádio, micro-ondas, infravermelho e luz visível. Em geral, não causam câncer, apenas aquecimento."
                    },
                    {
                        "titulo": "Ionizantes (Alta Energia)",
                        "texto": "Possuem tanta energia que arrancam elétrons dos átomos, podendo alterar o DNA e causar tumores. Incluem Ultravioleta forte, Raio X e Raio Gama."
                    }
                ]
            },
            {
                "tipo": "diagrama",
                "componente": "espectro-eletromagnetico"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Por que o Sol emite radiação eletromagnética perigosa, como o ultravioleta, que atravessa o vácuo até a Terra?",
                "opcoes": [
                    "Porque são ondas mecânicas muito rápidas.",
                    "Porque ondas eletromagnéticas não precisam de meio para viajar."
                ],
                "resposta": 1,
                "feedback_correto": "Exato. Ao contrário do som, as radiações do Sol viajam no vácuo espacial perfeitamente.",
                "feedback_incorreto": "Incorreto. Ondas mecânicas não sobrevivem no vácuo."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "30",
        "titulo": "Aula 30 - Aplicações das Radiações",
        "arquivo_origem": "9_301___9o_ano_aula_30_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Como usamos o Espectro?"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Rádio AM/FM:** O sinal AM viaja milhares de quilômetros. O sinal FM é de menor alcance, porém transmite mais dados (melhor qualidade sonora).",
                    "**Micro-ondas:** Além de esquentar comida (por fazer as moléculas de água vibrarem), o Wi-Fi, sinal de TV e sinal de celular funcionam via micro-ondas!",
                    "**Infravermelho:** É o calor invisível. Usado em câmeras térmicas e controles remotos.",
                    "**Ultravioleta (UV):** Bronzeia a pele e gera vitamina D, mas em excesso causa câncer de pele. Muito usado para esterilizar água e instrumentos.",
                    "**Raios X:** Atravessam a pele mas são barrados pelos ossos, perfeitos para radiografias médicas.",
                    "**Raios Gama:** Radiação mais poderosa e destrutiva do universo. Usada de forma altamente controlada para matar células de câncer (radioterapia) ou esterilizar alimentos em escala industrial."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula30_radiacoes.png",
                "alt": "Raios-X e radiotelescópio lado a lado",
                "legenda": "Diferentes tipos de radiações (Raios-X médicos e Ondas de Rádio) têm aplicações vitais para a humanidade."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Os Raios-X atravessam a carne mas são parados pelos ossos. Eles são uma forma de radiação:",
                "opcoes": [
                    "Ionizante (alta energia)",
                    "Não ionizante (baixa energia)"
                ],
                "resposta": 0,
                "feedback_correto": "Certo! Eles têm energia o suficiente para ionizar os átomos do corpo humano se a exposição for exagerada.",
                "feedback_incorreto": "Incorreto. Radiações de celulares são não-ionizantes. Raios-X são Ionizantes."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "31",
        "titulo": "Aula 31 - Observações Astronômicas",
        "arquivo_origem": "9_301___9o_ano_aula_31_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Evolução da Astronomia"
            },
            {
                "tipo": "paragrafo",
                "texto": "A observação do universo guiou a humanidade desde a antiguidade. A forma como enxergamos o Cosmos evoluiu junto com nossa tecnologia:"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Antiguidade:** As observações eram a olho nu. Os filósofos gregos descobriram que a Terra é esférica e debatiam o Geocentrismo (Ptolomeu - Terra no centro) versus o Heliocentrismo (Aristarco - Sol no centro).",
                    "**Astronomia Moderna (Séc XVII):** Galileu Galilei revolucionou tudo com o telescópio, observando as crateras da Lua e anéis de Saturno.",
                    "**Séculos XX e XXI:** Descobrimos a expansão do Universo (Teoria do Big Bang) e lançamos super telescópios espaciais, como o Hubble e o James Webb (2021), que conseguem enxergar outras galáxias e exoplanetas com precisão inédita."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula31_telescopio.png",
                "alt": "Grande telescópio óptico observando a Via Láctea",
                "legenda": "Telescópios modernos instalados em montanhas altas captam a luz visível de galáxias distantes."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Telescópios espaciais como o James Webb e o Hubble ficam fora da atmosfera porque...",
                "opcoes": [
                    "Ficam mais perto do Sol e economizam bateria.",
                    "A atmosfera da Terra distorce e bloqueia muitas frequências de luz."
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Eles evitam a poluição luminosa e a turbulência atmosférica terrestre.",
                "feedback_incorreto": "Errado. O principal motivo é que a nossa atmosfera funciona como um filtro embaçado para os astrônomos."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "32",
        "titulo": "Aula 32 - O Sistema Solar",
        "arquivo_origem": "9_301___9o_ano_aula_32_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Nossa Casa Estelar"
            },
            {
                "tipo": "paragrafo",
                "texto": "O Sistema Solar surgiu há 5 bilhões de anos a partir do colapso de uma nebulosa solar. No centro está o Sol, uma estrela anã amarela cuja gravidade mantém todos os astros em órbita."
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Planetas Rochosos",
                        "texto": "Os mais próximos do Sol: **Mercúrio, Vênus, Terra e Marte**. São menores, mais quentes e possuem poucas ou nenhuma lua."
                    },
                    {
                        "titulo": "Planetas Gasosos",
                        "texto": "Os mais distantes: **Júpiter, Saturno, Urano e Netuno**. São gigantescos, frios, possuem anéis e dezenas de luas."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Outros Astros do Sistema Solar"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Planetas Anões:** Astros que orbitam o Sol mas não são dominantes em suas órbitas (ex: Plutão, Ceres, Éris).",
                    "**Cometas:** Corpos de gelo, poeira e rocha. Quando se aproximam do Sol, o gelo vira gás, formando a famosa cauda (ex: Cometa Halley)."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula32_sistema_solar.png",
                "alt": "Diagrama do Sistema Solar",
                "legenda": "Nosso Sistema Solar, composto por uma estrela central (o Sol) e os corpos celestes que a orbitam."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Os 4 planetas rochosos (interiores) do Sistema Solar são:",
                "opcoes": [
                    "Júpiter, Saturno, Urano, Netuno",
                    "Mercúrio, Vênus, Terra, Marte"
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito. São os menores, mais densos e próximos ao Sol.",
                "feedback_incorreto": "Incorreto. Júpiter e companhia são gigantes gasosos."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "33",
        "titulo": "Aula 33 - Etnoastronomia",
        "arquivo_origem": "9_301___9o_ano_aula_33_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O que é Etnoastronomia?"
            },
            {
                "tipo": "paragrafo",
                "texto": "É o estudo de como culturas e povos indígenas observavam o céu e usavam esse conhecimento (transmitido oralmente por gerações) para guiar suas vidas."
            },
            {
                "tipo": "lista",
                "itens": [
                    "No Paraná, destacam-se os povos Guarani, Kaingang e Xetá. Para eles, o Sol e a Lua demarcam dias e noites.",
                    "**Constelações Indígenas:** Em vez de ver escorpiões ou ursos, eles criaram suas próprias constelações, como a do 'Homem Velho' (que marca o verão), a 'Anta' e o 'Guaxu' (Veado).",
                    "**Aplicações Práticas:** Analisando os astros, eles sabiam com precisão a época certa de plantar, colher, caçar e fazer rituais."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula33_etnoastronomia.png",
                "alt": "Constelação indígena da Ema projetada no céu noturno",
                "legenda": "A Constelação da Ema (culturas Tupi-Guarani), formada pelas nebulosas escuras da Via Láctea."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "A Etnoastronomia estuda o céu sob qual perspectiva?",
                "opcoes": [
                    "Apenas através da matemática ocidental e satélites.",
                    "Como diferentes culturas e povos antigos entendiam as estrelas e constelações."
                ],
                "resposta": 1,
                "feedback_correto": "Certo! É a antropologia do céu. Como povos indígenas brasileiros mapeavam o céu de forma diferente dos gregos.",
                "feedback_incorreto": "Incorreto. É a conexão da astronomia com a cultura ancestral humana (etnia)."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "34",
        "titulo": "Aula 34 - Vida Fora da Terra",
        "arquivo_origem": "9_301___9o_ano_aula_34_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Maior Mistério da Humanidade"
            },
            {
                "tipo": "paragrafo",
                "texto": "Estatisticamente, num Universo com bilhões de galáxias, a chance de haver vida é imensa. Mas até hoje, **não há nenhuma prova científica** da existência de vida (inteligente ou não) fora da Terra."
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Equação de Drake",
                        "texto": "Uma fórmula matemática criada para tentar estimar quantas civilizações alienígenas inteligentes poderiam existir. Os resultados variam muito."
                    },
                    {
                        "titulo": "Paradoxo de Fermi",
                        "texto": "A famosa pergunta: 'Se o universo é tão grande, onde está todo mundo?'. Tentamos achar sinais com radiotelescópios (Projeto SETI), mas só encontramos silêncio."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Hipóteses para o Silêncio"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**O Grande Filtro:** Surgir e evoluir a vida até a inteligência é tão difícil e raro que nós somos uma exceção, ou a maioria se extingue antes de conseguir.",
                    "**A Floresta Negra:** Existem civilizações avançadas, mas o Universo é perigoso, então todas se escondem de medo de serem destruídas por civilizações hostis."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aula34_exoplaneta.png",
                "alt": "Conceito artístico de um exoplaneta alienígena",
                "legenda": "Representação artística de um exoplaneta habitável: água em estado líquido e uma estrela hospedeira próxima."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "O Paradoxo de Fermi pode ser resumido pela pergunta:",
                "opcoes": [
                    "Como a vida surgiu na Terra?",
                    "'Onde está todo mundo?' Se o universo é tão grande, por que nunca achamos ETs?"
                ],
                "resposta": 1,
                "feedback_correto": "Isso! É o choque entre a alta probabilidade estatística de haver vida alienígena e a total falta de evidências até hoje.",
                "feedback_incorreto": "Errado. O paradoxo lida exatamente com o silêncio do cosmos perante nossa busca por ETs."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "R5",
        "titulo": "Aula R5 - Investigação Científica (Dalton)",
        "arquivo_origem": "9_301___9o_ano_aula_R5_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Evolução da Teoria Atômica"
            },
            {
                "tipo": "paragrafo",
                "texto": "Esta aula revisa a prova Paraná abordando os modelos atômicos que explicam do que a matéria é feita:"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Dalton (Bola de Bilhar):** O primeiro modelo científico. Dizia que o átomo era uma partícula minúscula, **maciça, esférica e indivisível**.",
                    "**Thomson (Pudim de Passas):** Descobriu o elétron (carga negativa) incrustado numa massa positiva. Provou que o átomo é divisível.",
                    "**Rutherford (Planetário):** O átomo possui um núcleo pequeno, denso e positivo, rodeado por uma grande eletrosfera vazia onde os elétrons giram.",
                    "**Bohr:** Aprimorou Rutherford mostrando que os elétrons giram em camadas ou níveis de energia específicos."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aular5_alquimia.png",
                "alt": "Bancada histórica de laboratório e alquimia",
                "legenda": "A investigação científica evoluiu a partir da observação minuciosa e experimentos práticos ao longo dos séculos."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "O primeiro passo tradicional do método científico de investigação é:",
                "opcoes": [
                    "A Observação",
                    "A Conclusão"
                ],
                "resposta": 0,
                "feedback_correto": "Certo! Tudo começa pela curiosidade em observar um fenômeno.",
                "feedback_incorreto": "Errado. A conclusão é o passo final!"
            }
        ],
        "bloqueada": false
    },
    {
        "id": "R6",
        "titulo": "Aula R6 - Modelos Atômicos",
        "arquivo_origem": "9_301___9o_ano_aula_R6_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Experimento de Rutherford"
            },
            {
                "tipo": "paragrafo",
                "texto": "Rutherford derrubou o modelo de Dalton ao bombardear uma fina lâmina de ouro com partículas alfa (positivas). O que ele observou?"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Observação",
                        "texto": "A imensa maioria das partículas **atravessou** a lâmina. Algumas poucas bateram e voltaram ou desviaram."
                    },
                    {
                        "titulo": "Conclusão",
                        "texto": "O átomo não é maciço! Ele é composto por um **grande espaço vazio** (eletrosfera) e um pequeno núcleo **positivo** (que repelia as partículas)."
                    }
                ]
            },
            {
                "tipo": "diagrama",
                "componente": "modelos-atomicos"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual cientista provou que o átomo é quase todo vazio, exceto por um pequeno núcleo denso?",
                "opcoes": [
                    "Bohr",
                    "Rutherford"
                ],
                "resposta": 1,
                "feedback_correto": "Exato! Com o experimento das partículas alfa na lâmina de ouro.",
                "feedback_incorreto": "Incorreto. Foi Rutherford. Bohr organizou a eletrosfera em camadas quantizadas."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "R7",
        "titulo": "Aula R7 - Tabela Periódica",
        "arquivo_origem": "9_301___9o_ano_aula_R7_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Organização dos Elementos"
            },
            {
                "tipo": "paragrafo",
                "texto": "Criada por Mendeleev, a tabela atual organiza os 118 elementos conhecidos em ordem crescente de **Número Atômico (Z)**, que é a quantidade de prótons no núcleo."
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Grupos (Colunas verticais):** Elementos na mesma coluna têm propriedades parecidas. Ex: Alcalinos (1), Calcogênios (16), Halogênios (17).",
                    "**Gases Nobres (Grupo 18):** Como o Hélio (He). São chamados assim pois são naturalmente muito estáveis e 'não reagem' (são inertes) com outros elementos.",
                    "**Leitura:** Geralmente o número atômico (prótons) fica no topo do quadradinho do elemento, enquanto o grupo é o número no topo da coluna."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aular7_tabela.svg",
                "alt": "Tabela Periódica dos Elementos Químicos",
                "legenda": "A Tabela Periódica organiza todos os elementos químicos conhecidos por número atômico e propriedades."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Gases Nobres são famosos por:",
                "opcoes": [
                    "Reagirem violentamente com água",
                    "Serem estáveis e pouco reativos"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Eles têm a camada de valência completa, por isso não gostam de fazer ligações.",
                "feedback_incorreto": "Errado. Quem reage violentamente com água são os metais alcalinos."
            }
        ],
        "bloqueada": false
    },
    {
        "id": "R8",
        "titulo": "Aula R8 - Funções Inorgânicas",
        "arquivo_origem": "9_301___9o_ano_aula_R8_2026.pdf",
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Os 4 Grandes Grupos de Substâncias"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Ácidos",
                        "texto": "Liberam íons **H+** em água. Começam com 'H' na fórmula. Ex: HCl (ácido do estômago), H2SO4 (bateria)."
                    },
                    {
                        "titulo": "Bases (Hidróxidos)",
                        "texto": "Liberam íons **OH-**. Terminam em 'OH'. Ex: NaOH (soda cáustica, usada para sabão e desentupir pias), Mg(OH)2."
                    }
                ]
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Óxidos:** Formados por apenas 2 elementos, sendo o último sempre o **Oxigênio (O)**. Ex: CO2, CaO (cal), Fe2O3 (ferrugem).",
                    "**Sais:** Formados pela união (Reação de Neutralização) entre um Ácido e uma Base. Ex: NaCl (sal de cozinha)."
                ]
            },
            {
                "tipo": "imagem",
                "src": "img/aular8_quimica.png",
                "alt": "Béqueres com soluções fluorescentes brilhantes",
                "legenda": "As funções inorgânicas são compostos fundamentais, como ácidos, bases, sais e óxidos, presentes na natureza e na indústria."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "O Limão tem sabor azedo. Quimicamente, isso indica a presença de:",
                "opcoes": [
                    "Uma Base (Hidróxido)",
                    "Um Ácido"
                ],
                "resposta": 1,
                "feedback_correto": "Certo! Ácidos possuem hidrogênio ionizável que confere o sabor azedo característico.",
                "feedback_incorreto": "Errado. Bases costumam ter sabor adstringente (como sabão ou caju verde). Azedo é ácido!"
            }
        ],
        "bloqueada": false
    }
];

const lessonsData3Tri = [
    {
        "id": "35",
        "titulo": "Aula 35 - Núcleo Celular",
        "arquivo_origem": "9_301___9o_ano_aula_35_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Centro de Comando da Célula Eucarionte"
            },
            {
                "tipo": "paragrafo",
                "texto": "Assim como o cérebro coordena as funções do nosso corpo, o **núcleo** atua como o grande centro de comando das células eucariontes (animais, plantas, fungos e protozoários). É no núcleo que fica protegido o **material genético (DNA)**, que contém as 'receitas' químicas necessárias para a célula produzir proteínas e se manter viva."
            },
            {
                "tipo": "subtitulo",
                "texto": "Estruturas que Compõem o Núcleo"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Envoltório Nuclear (Carioteca)",
                        "texto": "Dupla membrana que separa o interior do núcleo do citoplasma. Possui **poros nucleares** que controlam com precisão a entrada e saída de substâncias (como moléculas de RNA e enzimas)."
                    },
                    {
                        "titulo": "Nucleoplasma e Nucléolo",
                        "texto": "O **nucleoplasma** é um fluido gelatinoso que preenche o núcleo. O **nucléolo** é uma região densa e arredondada especializada na fabricação de RNA ribossômico para formação de ribossomos."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Cromatina: O DNA em Ação"
            },
            {
                "tipo": "paragrafo",
                "texto": "No interior do núcleo, as moléculas de DNA são extremamente longas. Para não se romperem nem embolarem, elas se associam a proteínas especiais formando filamentos frouxos chamados **cromatina**. O DNA é composto por milhares de trechos funcionais chamados **genes**, responsáveis por determinar nossas características, desde a cor dos olhos até o grupo sanguíneo."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual estrutura nuclear é responsável por regular as trocas de substâncias entre o núcleo e o citoplasma através de poros microscópicos?",
                "opcoes": [
                    "Nucléolo",
                    "Envoltório nuclear (Carioteca)",
                    "Cromatina",
                    "Ribossomo"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! O envoltório nuclear (ou carioteca) possui poros que selecionam o que entra e o que sai do núcleo celular.",
                "feedback_incorreto": "Incorreto. A estrutura que delimita o núcleo e possui poros para o transporte de substâncias é o Envoltório Nuclear (Carioteca)."
            }
        ]
    },
    {
        "id": "36",
        "titulo": "Aula 36 - Material Genético",
        "arquivo_origem": "9_301___9o_ano_aula_36_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Arquitetura do DNA"
            },
            {
                "tipo": "paragrafo",
                "texto": "O **DNA (Ácido Desoxirribonucleico)** possui o famoso formato de **dupla hélice** (uma escada em espiral). Os corrimãos são formados por fosfato e açúcar (desoxirribose), enquanto os degraus centrais são formados por pares de **bases nitrogenadas** que se unem por afinidade química rigorosa:"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Adenina (A)** sempre se pareia com a **Timina (T)**.",
                    "**Citosina (C)** sempre se pareia com a **Guanina (G)**.",
                    "A sequência dessas letras químicas funciona como um código binário da vida para programar a síntese de proteínas."
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "De Cromatina a Cromossomos"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Cromossomos",
                        "texto": "Quando a célula vai se dividir, a cromatina se enrola fortemente sobre si mesma em um processo chamado **espiralização**. Esse novelo hipercompactado de DNA é o cromossomo."
                    },
                    {
                        "titulo": "Cromossomos Homólogos",
                        "texto": "A espécie humana possui **46 cromossomos** organizados em **23 pares**. Em cada par de homólogos, um cromossomo veio do pai e o outro veio da mãe, contendo os mesmos tipos de genes nas mesmas posições."
                    }
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Se uma fita simples de DNA apresenta a sequência de bases nitrogenadas A-T-C-G, qual será a fita complementar correspondente?",
                "opcoes": [
                    "T-A-G-C",
                    "C-G-A-T",
                    "A-T-C-G",
                    "T-T-G-G"
                ],
                "resposta": 0,
                "feedback_correto": "Perfeito! Como A sempre se liga com T, e C sempre com G, o complemento de A-T-C-G é rigorosamente T-A-G-C.",
                "feedback_incorreto": "Incorreto. Lembre-se da regra de pareamento: Adenina (A) pareia com Timina (T), e Citosina (C) pareia com Guanina (G)."
            }
        ]
    },
    {
        "id": "37",
        "titulo": "Aula 37 - Radiações e Aplicações na Saúde",
        "arquivo_origem": "9_301___9o_ano_aula_37_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Radiações Ionizantes vs. Não-Ionizantes"
            },
            {
                "tipo": "paragrafo",
                "texto": "No 2º trimestre estudamos que a radiação faz parte do espectro eletromagnético. Na biologia e na saúde, classificamos a radiação pelo seu potencial de interagir com as moléculas das nossas células:"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Radiação Não-Ionizante",
                        "texto": "Possui baixa energia e não tem força para arrancar elétrons dos átomos. Exemplos: ondas de rádio, Wi-Fi, micro-ondas, luz visível e infravermelho. Não altera a estrutura química do DNA."
                    },
                    {
                        "titulo": "Radiação Ionizante",
                        "texto": "Possui altíssima energia, capaz de arrancar elétrons e quebrar ligações químicas no DNA. Exemplos: Raios Ultravioleta (UV extremos), Raios-X e Raios Gama. Podem induzir mutações genéticas."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Aplicações Tecnológicas na Medicina"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Diagnóstico por Imagem:** O Raio-X e a Tomografia Computadorizada usam feixes controlados de radiação para visualizar ossos e órgãos internos sem cirurgia invasiva.",
                    "**Radioterapia:** Utiliza doses focadas de radiação ionizante para destruir o DNA de células tumorais cancerígenas, impedindo sua proliferação.",
                    "**Medicina Nuclear:** Uso de radioisótopos (como Iodo-131 para a tireoide) tanto para diagnósticos precisos quanto para tratamentos seletivos.",
                    "**Proteção Radiológica:** Profissionais da saúde utilizam aventais de chumbo e dosímetros para evitar a exposição acumulativa."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Por que os técnicos de radiologia utilizam biombo e avental com camada de chumbo durante a realização de exames de Raio-X?",
                "opcoes": [
                    "Para manter a temperatura corporal do técnico.",
                    "Porque o chumbo é um metal denso capaz de barrar a passagem da radiação ionizante acumulativa.",
                    "Para evitar que as ondas de rádio interfiram no aparelho do exame.",
                    "Para melhorar a qualidade do foco na imagem do paciente."
                ],
                "resposta": 1,
                "feedback_correto": "Exato! Como o técnico opera a máquina diariamente, o chumbo serve de blindagem essencial contra a radiação ionizante acumulada.",
                "feedback_incorreto": "Incorreto. O avental de chumbo é um equipamento de proteção individual que absorve a radiação ionizante (Raios-X), protegendo o profissional."
            }
        ]
    },
    {
        "id": "38",
        "titulo": "Aula 38 - Divisão Celular: Mitose",
        "arquivo_origem": "9_301___9o_ano_aula_38_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Dividir para Multiplicar"
            },
            {
                "tipo": "paragrafo",
                "texto": "Todos nós começamos a vida como uma única célula microscópica: o zigoto (óvulo fecundado). Como nos transformamos em indivíduos com trilhões de células? A resposta é a **Mitose** — o processo pelo qual uma célula se divide originando **duas células-filhas geneticamente idênticas à célula-mãe**."
            },
            {
                "tipo": "subtitulo",
                "texto": "Funções Fundamentais da Mitose"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Crescimento do organismo:** Aumento do número total de células corporais durante o desenvolvimento.",
                    "**Regeneração e Cicatrização:** Substituição de células mortas ou lesionadas (ex: quando você machuca o joelho e a pele se reconstitui).",
                    "**Reprodução Assexuada:** Em seres unicelulares (como bactérias e leveduras), a divisão celular mitótica funciona como método de reprodução."
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Fases da Mitose (Pró-Meta-Ana-Tel)"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "1. Prófase & 2. Metáfase",
                        "texto": "Na **Prófase**, o DNA se condensa e a carioteca se desfaz. Na **Metáfase**, os cromossomos atingem máxima condensação e se alinham na placa equatorial (no meio da célula)."
                    },
                    {
                        "titulo": "3. Anáfase & 4. Telófase",
                        "texto": "Na **Anáfase**, as cromátides-irmãs se separam e são puxadas para polos opostos. Na **Telófase**, os núcleos se reconstituem e a célula se divide em duas (citocinese)."
                    }
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Se uma célula da pele humana que possui 46 cromossomos (2n = 46) sofrer mitose para cicatrizar um corte, quantas células serão geradas e com quantos cromossomos cada uma?",
                "opcoes": [
                    "4 células com 23 cromossomos cada.",
                    "2 células com 46 cromossomos cada.",
                    "2 células com 23 cromossomos cada.",
                    "1 célula com 92 cromossomos."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! A mitose é uma divisão equacional que gera 2 células geneticamente idênticas à original, mantendo os 46 cromossomos (2n).",
                "feedback_incorreto": "Incorreto. A mitose produz DUAS células-filhas idênticas, preservando exatamente o mesmo número de cromossomos da célula-mãe (46 no ser humano)."
            }
        ]
    },
    {
        "id": "39",
        "titulo": "Aula 39 - Divisão Celular: Meiose",
        "arquivo_origem": "9_301___9o_ano_aula_39_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Divisão Especial dos Gametas"
            },
            {
                "tipo": "paragrafo",
                "texto": "Se os óvulos e espermatozoides fossem produzidos por mitose, cada um teria 46 cromossomos. Na fecundação, o filho teria 92 cromossomos, e o neto 184! Para manter constante o número de cromossomos da espécie, a natureza criou a **Meiose** — uma divisão **reducional** que gera células com a metade dos cromossomos."
            },
            {
                "tipo": "subtitulo",
                "texto": "O Segredo da Variabilidade: Crossing-Over"
            },
            {
                "tipo": "paragrafo",
                "texto": "Durante a Prófase da Meiose I, ocorre o **crossing-over (permutação)**: os cromossomos homólogos emparelham-se e trocam pedaços de DNA entre si. Esse fenômeno 'embaralha' os genes maternos e paternos, garantindo que nenhum gameta seja igual ao outro — é por isso que você é diferente dos seus irmãos!"
            },
            {
                "tipo": "subtitulo",
                "texto": "Mitose vs. Meiose: O Confronto"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Mitose (Células Somáticas)",
                        "texto": "• Ocorre no corpo todo (pele, ossos, músculos)\n• 1 divisão resulta em 2 células-filhas\n• Mantém a ploidia: 2n → 2n (46 cromossomos)\n• Clones genéticos (sem variabilidade)"
                    },
                    {
                        "titulo": "Meiose (Células Germinativas)",
                        "texto": "• Ocorre nas gônadas (testículos e ovários)\n• 2 divisões sucessivas resultam em 4 células\n• Reduz a ploidia: 2n → n (23 cromossomos)\n• Alta variabilidade genética (crossing-over)"
                    }
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual é a principal consequência biológica do fenômeno do crossing-over ocorrido durante a Meiose I?",
                "opcoes": [
                    "Duplicar a quantidade de cromossomos na célula-filha.",
                    "Aumentar a variabilidade genética ao criar novas combinações de alelos.",
                    "Impedir que ocorra a fecundação entre os gametas.",
                    "Transformar uma célula eucarionte em procarionte."
                ],
                "resposta": 1,
                "feedback_correto": "Muito bem! O crossing-over embaralha os trechos entre cromossomos homólogos, gerando novas combinações gênicas únicas.",
                "feedback_incorreto": "Incorreto. O crossing-over é responsável por recombinar os genes entre cromossomos homólogos, gerando variabilidade genética."
            }
        ]
    },
    {
        "id": "40",
        "titulo": "Aula 40 - Hereditariedade",
        "arquivo_origem": "9_301___9o_ano_aula_40_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Como as Características Passam de Pais para Filhos?"
            },
            {
                "tipo": "paragrafo",
                "texto": "A **hereditariedade** é o processo biológico pelo qual as características genéticas são transmitidas através das gerações — de bisavós para avós, de avós para pais e de pais para filhos. Essa transmissão ocorre por meio de células reprodutivas especializadas: os **gametas**."
            },
            {
                "tipo": "subtitulo",
                "texto": "Gametas e a Fecundação"
            },
            {
                "tipo": "paragrafo",
                "texto": "Na espécie humana, cada gameta (o espermatozoide do pai e o óvulo da mãe) carrega **23 cromossomos**. Na **fecundação**, ocorre a fusão dessas duas células, formando o **zigoto**, que agora possui **46 cromossomos** reunindo o patrimônio genético de ambos os parentais."
            },
            {
                "tipo": "subtitulo",
                "texto": "Reprodução Sexuada vs. Assexuada"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Reprodução Sexuada (Com Gametas)",
                        "texto": "Envolve a fusão do espermatozoide com o óvulo. Como há mistura do material genético paterno e materno, os filhos **são geneticamente diferentes dos pais**, gerando **variabilidade genética** na população."
                    },
                    {
                        "titulo": "Reprodução Assexuada (Sem Gametas)",
                        "texto": "Ocorre por divisão corporal ou fragmentação (exemplo das **estrelas-do-mar**, que geram clones a partir de braços perdidos). Os descendentes são **geneticamente idênticos (clones)**, sem variabilidade genética."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Por que a Reprodução é Importante?"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Continuidade da Espécie:** Permite a geração de novos indivíduos, evitando a extinção ao longo do tempo.",
                    "**Transmissão de Informações:** Mantém as instruções genéticas essenciais para a formação dos organismos de geração em geração.",
                    "**Adaptação e Sobrevivência:** Na reprodução sexuada, a variabilidade genética permite que alguns indivíduos tenham características mais adaptadas a mudanças no ambiente."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Uma estrela-do-mar dividiu seu corpo e gerou um novo indivíduo a partir de um pedaço viável. Sobre esse tipo de reprodução e sua diversidade genética, é correto afirmar que:",
                "opcoes": [
                    "Trata-se de reprodução sexuada com alta variabilidade genética.",
                    "Trata-se de reprodução assexuada, gerando descendentes geneticamente idênticos (clones) sem variabilidade genética.",
                    "Ocorreu fusão de espermatozoide e óvulo com 23 cromossomos cada.",
                    "Houve crossing-over durante a divisão corporal."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! A reprodução por divisão corporal é assexuada; não há mistura de gametas, gerando clones geneticamente idênticos.",
                "feedback_incorreto": "Incorreto. A fragmentação da estrela-do-mar é um processo assexuado que não envolve gametas nem gera variabilidade genética."
            }
        ]
    },
    {
        "id": "41",
        "titulo": "Aula 41 - Primeira Lei de Mendel",
        "arquivo_origem": "9_301___9o_ano_aula_41_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Gregor Mendel: O Pai da Genética"
            },
            {
                "tipo": "paragrafo",
                "texto": "No século XIX, muito antes de sabermos o que era DNA, o monge austríaco **Gregor Mendel** realizou experimentos brilhantes cultivando ervilhas-de-cheiro (*Pisum sativum*). Ele escolheu essas plantas porque elas possuem ciclo de vida curto, fácil cultivo, flores fechadas (autofecundação) e características bem contrastantes (como cor verde ou amarela da semente)."
            },
            {
                "tipo": "subtitulo",
                "texto": "O Experimento Clássico de Mendel"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Geração Parental (P):** Cruzou ervilhas puras amarelas com ervilhas puras verdes.",
                    "**Geração F1 (Primeira Geração de Filhos):** 100% das ervilhas nasceram amarelas! O caráter verde parecia ter 'desaparecido'.",
                    "**Geração F2 (Autofecundação de F1):** O caráter verde reapareceu! Para cada **3 amarelas**, nascia **1 verde** (proporção 3:1)."
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "A Lei da Segregação dos Fatores"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Fatores Dominantes (V)",
                        "texto": "O alelo para cor amarela é dominante (V). Basta um alelo 'V' para a planta ser amarela (genótipos VV ou Vv)."
                    },
                    {
                        "titulo": "Fatores Recessivos (v)",
                        "texto": "O alelo para cor verde é recessivo (v). Só manifesta a cor verde quando estiver em homozigose (genótipo vv)."
                    }
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Na Primeira Lei de Mendel, qual foi a proporção fenotípica observada na geração F2 ao cruzar plantas híbridas heterozigotas (Vv x Vv)?",
                "opcoes": [
                    "100% amarelas e 0% verdes.",
                    "50% amarelas e 50% verdes.",
                    "3 dominantes (amarelas) para 1 recessiva (verde).",
                    "1 dominante para 3 recessivas."
                ],
                "resposta": 2,
                "feedback_correto": "Exato! A famosa proporção mendeliana da F2 é 3:1 (75% com fenótipo dominante e 25% com fenótipo recessivo).",
                "feedback_incorreto": "Incorreto. Na geração F2, três quartos das plantas manifestam o caráter dominante e um quarto manifesta o recessivo (proporção 3:1)."
            }
        ]
    },
    {
        "id": "42",
        "titulo": "Aula 42 - Aplicando a Primeira Lei de Mendel",
        "arquivo_origem": "9_301___9o_ano_aula_42_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Dominando o Quadro de Punnett"
            },
            {
                "tipo": "diagrama",
                "componente": "quadro-punnett"
            },
            {
                "tipo": "paragrafo",
                "texto": "O **Quadro de Punnett** é uma ferramenta gráfica simples em formato de grade que permite prever as chances matemáticas de nascimento de descendentes em cruzamentos genéticos. Ele simula todas as combinações possíveis entre os gametas do pai e da mãe."
            },
            {
                "tipo": "subtitulo",
                "texto": "Passo a Passo: Cruzamento de Dois Heterozigotos (Aa x Aa)"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "1. Separando os Gametas",
                        "texto": "Pai (Aa) produz espermatozoides: 50% **A** e 50% **a**.\nMãe (Aa) produz óvulos: 50% **A** e 50% **a**."
                    },
                    {
                        "titulo": "2. Preenchendo a Grade",
                        "texto": "• **A** com **A** → **AA** (25%)\n• **A** com **a** → **Aa** (25%)\n• **a** com **A** → **Aa** (25%)\n• **a** com **a** → **aa** (25%)"
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Genética Humana no Dia a Dia"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Albinismo:** Condição genética recessiva (aa) onde o corpo não produz o pigmento melanina.",
                    "**Lóbulo da Orelha:** Lóbulo solto é determinado por um alelo dominante (L_), enquanto lóbulo preso é recessivo (ll).",
                    "**Sensibilidade ao PTC:** Capacidade de sentir gosto amargo em substâncias específicas, também regulada por genes mendelianos simples."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Um casal, ambos heterozigotos para o albinismo (Aa x Aa), planeja ter um filho. Qual é a probabilidade percentual de essa criança nascer albina (aa)?",
                "opcoes": [
                    "0%",
                    "25% (1 em 4 chances)",
                    "50% (2 em 4 chances)",
                    "75% (3 em 4 chances)"
                ],
                "resposta": 1,
                "feedback_correto": "Correto! No cruzamento Aa x Aa, temos: AA (25%), Aa (50%) e aa (25%). A chance de nascer albino (aa) é de 25%.",
                "feedback_incorreto": "Incorreto. Fazendo o Quadro de Punnett para Aa x Aa, apenas o quadrante 'aa' resulta em albinismo, correspondendo a 1/4 (25%)."
            }
        ]
    },
    {
        "id": "43",
        "titulo": "Aula 43 - Engenharia Genética",
        "arquivo_origem": "9_301___9o_ano_aula_43_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Revolução da Biotecnologia"
            },
            {
                "tipo": "paragrafo",
                "texto": "A **Engenharia Genética** é o conjunto de técnicas moleculares que permite manipular diretamente o DNA dos seres vivos, cortando, colando ou transferindo genes entre diferentes organismos com propósitos médicos, agrícolas ou industriais."
            },
            {
                "tipo": "subtitulo",
                "texto": "Principais Ferramentas e Conquistas"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Organismos Transgênicos (OGMs)",
                        "texto": "Seres que receberam genes de outra espécie. Exemplo histórico: a **insulina humana**, que hoje é produzida em larga escala por bactérias modificadas que receberam o gene humano, salvando milhões de diabéticos."
                    },
                    {
                        "titulo": "Edição Gênica: CRISPR-Cas9",
                        "texto": "Funciona como um processador de texto genético ('Ctrl+F e Ctrl+V' biológico). Permite localizar trechos defeituosos do DNA e reescrevê-los com precisão atômica, revolucionando a cura de doenças genéticas."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Bioética: Até Onde Podemos Ir?"
            },
            {
                "tipo": "lista",
                "itens": [
                    "A biotecnologia oferece soluções incríveis, mas exige debates éticos sérios (Bioética).",
                    "É seguro alterar o genoma de embriões humanos? Quais são os impactos a longo prazo de plantas transgênicas no meio ambiente?",
                    "A ciência avança com responsabilidade através de comitês internacionais de biossegurança."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "O que caracteriza rigorosamente um organismo como sendo 'transgênico'?",
                "opcoes": [
                    "Ele foi clonado a partir de uma célula somática comum.",
                    "Ele possui genes inseridos provenientes de uma espécie diferente.",
                    "Ele foi criado sem nenhum contato com material genético.",
                    "Ele se reproduz apenas de forma assexuada por brotamento."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! A definição de transgênico é exatamente o organismo que carrega e expressa genes vindos de outra espécie (DNA recombinante).",
                "feedback_incorreto": "Incorreto. Um organismo transgênico é aquele que recebeu trechos de DNA transferidos de outra espécie distinta."
            }
        ]
    },
    {
        "id": "44",
        "titulo": "Aula 44 - Introdução à Evolução",
        "arquivo_origem": "9_301___9o_ano_aula_44_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Que é Evolução Biológica?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Na Biologia, a palavra **evolução** não significa 'melhoria' ou 'progresso rumo à perfeição', mas sim **transformação e adaptação das espécies ao longo das gerações**. Ela explica a impressionante biodiversidade do planeta a partir de ancestrais comuns."
            },
            {
                "tipo": "subtitulo",
                "texto": "Evidências Concretas da Evolução"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Fósseis",
                        "texto": "Restos petrificados de ossos, conchas, pegadas ou organismos preservados em gelo e âmbar. Provam que espécies do passado eram diferentes das atuais e nos mostram formas de transição."
                    },
                    {
                        "titulo": "Anatomia Comparada",
                        "texto": "O estudo da estrutura do corpo revela parentescos ancestrais. Os membros dianteiros de humanos, baleias, morcegos e gatos possuem os mesmos ossos fundamentais organizados de maneira semelhante."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Homologia vs. Analogia"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Órgãos Homólogos:** Mesma origem embrionária e ancestral comum, mas podem ter funções diferentes (ex: o braço humano, a nadadeira da baleia e a asa do morcego).",
                    "**Órgãos Análogos:** Funções idênticas para adaptação ao mesmo ambiente, mas origens embrionárias e ancestrais totalmente diferentes (ex: a asa da ave e a asa da borboleta).",
                    "**Evidências Moleculares:** Quanto mais próximo o parentesco evolutivo de duas espécies, mais parecida é a sequência de letras químicas do seu DNA."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "A nadadeira de um golfinho e o braço de um ser humano possuem os mesmos ossos na mesma sequência embrionária. Essa semelhança anatômica é um exemplo de:",
                "opcoes": [
                    "Órgãos análogos.",
                    "Órgãos homólogos, indicando ancestralidade comum.",
                    "Fossilização instantânea.",
                    "Reprodução assexuada direta."
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Estruturas com a mesma origem embrionária e arquitetura óssea herdadas de um ancestral comum são órgãos homólogos.",
                "feedback_incorreto": "Incorreto. Como possuem a mesma estrutura óssea e origem embrionária compartilhada, são classificados como Órgãos Homólogos."
            }
        ]
    },
    {
        "id": "45",
        "titulo": "Aula 45 - Fixismo e Lamarckismo",
        "arquivo_origem": "9_301___9o_ano_aula_45_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Cenário Histórico: Do Fixismo à Mudança"
            },
            {
                "tipo": "paragrafo",
                "texto": "Durante séculos, acreditava-se no **Fixismo**: a ideia de que todas as espécies haviam sido criadas prontas e imutáveis desde o início dos tempos. No entanto, a descoberta de fósseis de animais gigantescos que não existiam mais colocou o fixismo em cheque."
            },
            {
                "tipo": "subtitulo",
                "texto": "Jean-Baptiste Lamarck e a Primeira Teoria Evolutiva"
            },
            {
                "tipo": "paragrafo",
                "texto": "Em 1809, o naturalista francês Lamarck teve a grande coragem científica de propor que os seres vivos se transformavam ao longo do tempo para se adaptarem ao meio ambiente. Sua teoria fundamentava-se em dois princípios:"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "1. Lei do Uso e Desuso",
                        "texto": "O uso frequente e contínuo de um órgão faria com que ele se desenvolvesse e aumentasse de tamanho; já o desuso faria com que o órgão enfraquecesse e atrofiasse."
                    },
                    {
                        "titulo": "2. Transmissão dos Caracteres Adquiridos",
                        "texto": "As alterações físicas desenvolvidas pelo organismo durante a vida seriam passadas diretamente aos seus descendentes (ex: o pescoço da girafa teria esticado por tentar alcançar folhas altas)."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Por Que Lamarck Estava Equivocado?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Embora Lamarck tenha sido pioneiro em reconhecer a evolução, hoje sabemos pela genética que alterações físicas corporais (células somáticas) **não alteram o DNA dos espermatozoides e óvulos**. Se você passar a vida na academia puxando peso e ficar musculoso, seu bebê não nascerá musculoso!"
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual foi o principal equívoco da hipótese evolutiva apresentada por Jean-Baptiste Lamarck à luz da genética moderna?",
                "opcoes": [
                    "Afirmar que a Terra tinha mais de 4 bilhões de anos.",
                    "Acreditar que características físicas adquiridas pelo uso e desuso corporal durante a vida poderiam ser transmitidas aos descendentes pelo DNA.",
                    "Dizer que as espécies nunca mudam e são fixas.",
                    "Negar a existência de fósseis na natureza."
                ],
                "resposta": 1,
                "feedback_correto": "Exato! Modificações adquiridas nas células do corpo (somáticas) não alteram os genes das células germinativas (gametas), não sendo passadas aos filhos.",
                "feedback_incorreto": "Incorreto. O grande erro de Lamarck foi propor que as alterações somáticas adquiridas em vida seriam transmitidas aos filhos (Lei dos Caracteres Adquiridos)."
            }
        ]
    },
    {
        "id": "46",
        "titulo": "Aula 46 - Darwinismo",
        "arquivo_origem": "9_301___9o_ano_aula_46_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "A Jornada de Charles Darwin"
            },
            {
                "tipo": "paragrafo",
                "texto": "Em 1831, o jovem britânico **Charles Darwin** embarcou no navio *HMS Beagle* para uma viagem de 5 anos ao redor do mundo. Ao visitar o arquipélago de **Galápagos**, Darwin notou que pássaros (tentilhões) muito parecidos tinham bicos diferentes em cada ilha, perfeitamente adaptados ao alimento local (sementes duras, insetos, cactos)."
            },
            {
                "tipo": "subtitulo",
                "texto": "O Mecanismo da Seleção Natural"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Variabilidade Pré-Existente:** Em qualquer população, os indivíduos nunca são idênticos (nascem com pequenas variações naturais).",
                    "**Luta pela Sobrevivência:** Como nascem mais filhotes do que o ambiente pode alimentar, há competição por recursos (comida, água, abrigo, parceiros).",
                    "**Sobrevivência do Mais Apto:** Indivíduos que por sorte herdaram variações favoráveis têm mais chances de sobreviver aos predadores e ao clima.",
                    "**Reprodução Diferencial:** Os sobreviventes mais adaptados se reproduzem e deixam mais descendentes, aumentando a frequência dessas características úteis na população."
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "O Caso das Girafas: Lamarck vs. Darwin"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Visão de Lamarck",
                        "texto": "As girafas tinham pescoço curto. Como precisavam comer as folhas altas, esticaram o pescoço continuamente (uso) e passaram o pescoço comprido para a próxima geração."
                    },
                    {
                        "titulo": "Visão de Darwin",
                        "texto": "Já existiam girafas de pescoço mais curto e de pescoço mais longo na população. Quando a vegetação rasteira acabou, as de pescoço longo alcançaram alimento, sobreviveram e geraram mais filhotes."
                    }
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "De acordo com a teoria da Seleção Natural de Charles Darwin, qual é o papel desempenhado pelo meio ambiente na evolução?",
                "opcoes": [
                    "O meio ambiente induz e 'obriga' o organismo a sofrer a mutação que ele precisa.",
                    "O meio ambiente atua como um filtro seletivo, favorecendo a sobrevivência dos indivíduos que já possuíam variações vantajosas.",
                    "O meio ambiente mantém todas as espécies imutáveis ao longo do tempo.",
                    "O meio ambiente não tem nenhuma influência sobre as espécies biológicas."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! O ambiente não 'cria' a característica; ele seleciona as variações que já existiam previamente na população!",
                "feedback_incorreto": "Incorreto. No Darwinismo, o ambiente atua como um selecionador (filtro natural), favorecendo os mais adaptados àquele contexto."
            }
        ]
    },
    {
        "id": "47",
        "titulo": "Aula 47 - Teoria Sintética da Evolução",
        "arquivo_origem": "9_301___9o_ano_aula_47_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Que Darwin Não Conseguiu Explicar?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Darwin provou com maestria que a seleção natural escolhe os mais aptos. Porém, ele não sabia responder a uma pergunta crucial: *de onde vinham as variações entre os indivíduos e como elas eram transmitidas?* No século XIX, ainda não se conhecia a estrutura do DNA nem os cromossomos."
            },
            {
                "tipo": "subtitulo",
                "texto": "O Neodarwinismo: Darwin + Genética"
            },
            {
                "tipo": "paragrafo",
                "texto": "No século XX, a união da Seleção Natural de Darwin com as Leis da Genética e a Biologia Molecular deu origem à **Teoria Sintética da Evolução (ou Neodarwinismo)**. Ela explica os motores reais da diversidade biológica:"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Mutações Genéticas",
                        "texto": "Erros espontâneos ou induzidos na replicação do DNA. É a **fonte primária e original** de novos alelos e características genéticas na natureza."
                    },
                    {
                        "titulo": "Recombinação Gênica",
                        "texto": "Ocorrida na meiose (crossing-over e segregação independente dos cromossomos) e na fecundação aleatória. Reembaralha os alelos existentes criando combinações únicas."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Como a Evolução Funciona na Prática?"
            },
            {
                "tipo": "paragrafo",
                "texto": "A **mutação** e a **recombinação** produzem a variedade de indivíduos na população de forma aleatória. Em seguida, a **seleção natural** entra em ação de forma não aleatória, escolhendo e preservando as combinações genéticas que conferem maior chance de sobrevivência e reprodução no ambiente."
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual processo biológico é considerado a fonte PRIMÁRIA geradora de novos alelos e novidades genéticas em uma população?",
                "opcoes": [
                    "A seleção natural.",
                    "A mutação genética.",
                    "O isolamento geográfico.",
                    "A Lei do Uso e Desuso."
                ],
                "resposta": 1,
                "feedback_correto": "Correto! Apenas a mutação é capaz de criar genes e alelos inéditos. A recombinação e a seleção natural apenas reorganizam e filtram o que já existe.",
                "feedback_incorreto": "Incorreto. A fonte primária de novidade genética no DNA é a Mutação Genética."
            }
        ]
    },
    {
        "id": "48",
        "titulo": "Aula 48 - Especiação e Ancestralidade",
        "arquivo_origem": "9_301___9o_ano_aula_48_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Que é uma Espécie Biológica?"
            },
            {
                "tipo": "paragrafo",
                "texto": "Segundo o conceito biológico, uma **espécie** é um grupo de populações cujos indivíduos são capazes de se cruzar naturalmente e gerar **descendentes férteis**. Exemplo: um cavalo e uma jumenta podem cruzar e gerar o burro/mula, mas como o burro é estéril, cavalos e jumentos pertencem a espécies diferentes."
            },
            {
                "tipo": "subtitulo",
                "texto": "As Etapas da Especiação Alopátrica"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**1. População Ancestral Comum:** Uma espécie original ocupa determinado território homogêneo.",
                    "**2. Isolamento Geográfico:** Uma barreira física (surgimento de um grande rio, abertura de um desfiladeiro ou cadeia de montanhas) separa a população em dois grupos isolados.",
                    "**3. Mutações e Seleções Diferenciadas:** Ao longo de milhares de anos em climas e pressões ecológicas diferentes, cada grupo acumula mutações distintas.",
                    "**4. Isolamento Reprodutivo:** Mesmo que a barreira física desapareça no futuro, os dois grupos acumularam tantas diferenças genéticas e comportamentais que não conseguem mais cruzar ou gerar filhos férteis. Nasceram **duas novas espécies**!"
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Árvores Filogenéticas e Cladogênese"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Cladogênese",
                        "texto": "Ruptura ou divisão de uma linhagem ancestral que dá origem a dois ou mais ramos evolutivos distintos (bifurcação na árvore da vida)."
                    },
                    {
                        "titulo": "Anagênese",
                        "texto": "Transformação gradual e contínua de características dentro de uma mesma linhagem populacional ao longo do tempo, sem divisão de ramos."
                    }
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual é a etapa definitiva que consolida o surgimento irreversível de duas espécies distintas a partir de uma população original que estava isolada geograficamente?",
                "opcoes": [
                    "A alteração imediata da cor da pelagem.",
                    "O estabelecimento do isolamento reprodutivo entre as populações.",
                    "A extinção de todos os predadores da região.",
                    "O retorno das populações ao mesmo ninho."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! O isolamento reprodutivo é o marco definitivo da especiação: a partir desse momento, as populações tornam-se biologicamente independentes.",
                "feedback_incorreto": "Incorreto. A especiação só se conclui quando ocorre o Isolamento Reprodutivo, impedindo que as populações voltem a trocar genes."
            }
        ]
    },
    {
        "id": "49",
        "titulo": "Aula 49 - Unidades de Conservação e Educação Ambiental",
        "arquivo_origem": "9_301___9o_ano_aula_49_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "O Que São Unidades de Conservação (UCs)?"
            },
            {
                "tipo": "paragrafo",
                "texto": "O Brasil abriga a maior biodiversidade do planeta. Para proteger esse patrimônio inestimável contra queimadas e desmatamentos ilegais, foi criado em 2000 o **SNUC (Sistema Nacional de Unidades de Conservação)** pela Lei nº 9.985. As UCs são áreas territoriais com características ecológicas relevantes delimitadas e protegidas por lei."
            },
            {
                "tipo": "subtitulo",
                "texto": "Os Dois Grandes Grupos de UCs"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "1. Unidades de Proteção Integral",
                        "texto": "Objetivo: **Preservação rigorosa da natureza**.\nPermitido apenas o **uso indireto** dos recursos naturais (pesquisas científicas autorizadas, educação ambiental e turismo ecológico controlado).\nExemplos: Parque Nacional, Reserva Biológica, Estação Ecológica (Ex no Paraná: Cânion do Guartelá, Parque Estadual de Vila Velha, Ilha do Mel)."
                    },
                    {
                        "titulo": "2. Unidades de Uso Sustentável",
                        "texto": "Objetivo: **Conciliar a conservação com o uso responsável e sustentável**.\nPermite a presença e a permanência de comunidades tradicionais (ribeirinhos, caiçaras, extrativistas, indígenas) explorando recursos como castanhas e frutos sem desmatar.\nExemplos: Área de Proteção Ambiental (APA), Reserva Extrativista (RESEX)."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "O Papel da Educação Ambiental"
            },
            {
                "tipo": "lista",
                "itens": [
                    "A conservação não se faz apenas com leis e cercas, mas com a conscientização ativa da sociedade.",
                    "A **Educação Ambiental** transforma nossa relação com a natureza, ensinando que a floresta em pé fornece serviços ecossistêmicos vitais (água potável, regulação das chuvas e equilíbrio climático)."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Uma família de caiçaras vive há gerações coletando caranguejos e frutos em um manguezal protegido, sem destruir o ecossistema. Em qual categoria de Unidade de Conservação essa prática tradicional é permitida e valorizada por lei?",
                "opcoes": [
                    "Unidade de Proteção Integral.",
                    "Unidade de Uso Sustentável (ex: RESEX ou APA).",
                    "Área de Mineração Industrial.",
                    "Estação Ecológica Restrita."
                ],
                "resposta": 1,
                "feedback_correto": "Correto! As Unidades de Uso Sustentável foram desenhadas exatamente para equilibrar a preservação ecológica com as atividades tradicionais sustentáveis de populações locais.",
                "feedback_incorreto": "Incorreto. Atividades de extrativismo tradicional sustentável são autorizadas e acolhidas nas Unidades de Uso Sustentável."
            }
        ]
    },
    {
        "id": "50",
        "titulo": "Aula 50 - Impactos Ambientais e Sustentabilidade",
        "arquivo_origem": "9_301___9o_ano_aula_50_2026.pdf",
        "bloqueada": false,
        "conteudo": [
            {
                "tipo": "subtitulo",
                "texto": "Impactos da Ação Antrópica na Terra"
            },
            {
                "tipo": "paragrafo",
                "texto": "Chamam-se **impactos ambientais** quaisquer alterações físicas, químicas ou biológicas no meio ambiente provocadas pelas atividades humanas (antrópicas). Com o aumento da população global e a industrialização desenfreada, o planeta enfrenta desafios ecológicos urgentes."
            },
            {
                "tipo": "subtitulo",
                "texto": "Principais Problemas Ambientais Globais"
            },
            {
                "tipo": "colunas",
                "colunas": [
                    {
                        "titulo": "Desmatamento e Perda de Habitats",
                        "texto": "A conversão de florestas nativas em pastagens ou monoculturas expulsa a fauna nativa, empobrece o solo e libera gigantescas quantidades de carbono (CO₂) estocado na biomassa vegetal."
                    },
                    {
                        "titulo": "Poluição e Aquecimento Global",
                        "texto": "A queima massiva de combustíveis fósseis intensifica o efeito estufa, provocando ondas de calor extremo, derretimento de geleiras e tempestades severas. O esgoto e fertilizantes nos rios causam a **eutrofização**."
                    }
                ]
            },
            {
                "tipo": "subtitulo",
                "texto": "Caminhos para a Sustentabilidade"
            },
            {
                "tipo": "lista",
                "itens": [
                    "**Economia Circular:** Reutilizar, reciclar e reaproveitar insumos, eliminando o conceito de 'lixo' e diminuindo a extração de novas matérias-primas.",
                    "**Transição Energética:** Troca progressiva de usinas a carvão e petróleo por matrizes limpas e renováveis (energia solar, eólica, biomassa e hidrogênio verde).",
                    "**Restauração Ecológica e Corredores de Biodiversidade:** Reflorestamento de matas ciliares e conexão de fragmentos de mata para permitir o livre trânsito dos animais.",
                    "**Consumo Consciente:** Cada escolha individual de compra, reciclagem e economia de água e energia reduz nossa pegada ecológica pessoal."
                ]
            },
            {
                "tipo": "micro_quiz",
                "pergunta": "Qual é a definição mais amplamente aceita para o conceito de 'Desenvolvimento Sustentável'?",
                "opcoes": [
                    "Explorar todos os recursos naturais o mais rápido possível para acelerar o crescimento econômico.",
                    "Atender às necessidades da geração atual sem comprometer a capacidade das futuras gerações de atenderem às suas próprias necessidades.",
                    "Paralisar completamente todas as indústrias e tecnologias do mundo moderno.",
                    "Substituir toda a agricultura mundial por cultivo sintético em laboratório."
                ],
                "resposta": 1,
                "feedback_correto": "Perfeito! Esse é o princípio basilar da sustentabilidade: suprir o presente garantindo que os filhos e netos tenham um planeta saudável e fértil.",
                "feedback_incorreto": "Incorreto. Desenvolvimento sustentável é a capacidade de satisfazer o presente sem esgotar os recursos das próximas gerações."
            }
        ]
    }
];

const lessonsByTrimester = {
    "2": lessonsData2Tri,
    "3": lessonsData3Tri
};

// Fallback legado para compatibilidade
const lessonsData = lessonsData3Tri;
