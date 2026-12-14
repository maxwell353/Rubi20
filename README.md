# Rubi20

Aplicativo mobile de Tormenta20 para Android e iOS, com uma paleta roxa e uma ilustração original do Rubi da Virtude. A mesma arte é usada no ícone de builds nativas.

## Ficha de Arton

A Home e a barra inferior dão acesso a Personagens, Campanhas, Regras da casa e Conta. Em Personagens, configure nome, raça, classe, origem, divindade, nível e atributos. Toque em um personagem para abrir a ficha e use o lápis para editá-lo. Campanhas e Regras da casa têm registros locais pesquisáveis.

Dentro da ficha, a barra inferior abre Home, Combate, Habilidades, Magias e Inventário. Perícias, Condições, Parceiros e Informações ficam na Home da ficha. Use o lápis para escolher uma foto da galeria, que fica salva no aparelho e substitui o rubi na ficha do personagem.

Os dados ficam no armazenamento local do aplicativo. Edite o nível e os atributos pelo lápis no cartão **Ficha de Arton**. Em **Perícias**, abra uma linha para ver as parcelas calculadas e toque em uma parcela para ajustá-la naquela perícia. O total e a rolagem seguem a ficha automática Jogo do Ano. Parâmetros de magias, valores em tibares e carga máxima são preenchidos manualmente. A carga atual soma os espaços dos itens multiplicados pelas quantidades.

Em **Combate**, configure PV, PM, Defesa e deslocamento. Os dados e ataques ficam na mesma aba. Cadastre os custos em PV e PM em **Habilidades**, escolha uma habilidade em Combate e toque em **Usar** para debitar os dois valores. Ao usar uma magia com custo configurado, o app desconta seus PM.

Em **Parceiros**, escolha um tipo do catálogo. O grau inicial é Iniciante, e a descrição acompanha o grau selecionado.

Em **Inventário**, abra o catálogo para pesquisar por nome e filtrar por categoria, subcategoria ou livro. Toque em um item para ler **Como usar e efeitos**, com a referência da descrição. Ao adicionar o item, a ficha recebe a descrição preenchida. Munições em pacote ocupam os espaços indicados para o pacote.

Em **Magias**, pesquise o catálogo, consulte os detalhes e adicione magias à ficha. Em **Combate → Usar magia**, escolha a magia, configure o limite de conjuração, selecione os aprimoramentos e informe reduções aplicáveis. Confira o custo final e a expressão dos dados antes de confirmar. O lançamento desconta os PM e libera a rolagem digital.

Em **Combate**, a ficha calcula Defesa, PV e PM a partir de raça, classe, nível, atributos e bônus de defesa cadastrados no equipamento. A conjuração mostra o atributo-chave disponível e calcula a CD como 10 + metade do nível arredondada para baixo + modificador. Para Arcanista, selecione o caminho para aplicar o atributo correto. Ajustes manuais podem ser restaurados para os valores automáticos.

Em **Habilidades → Catálogo**, pesquise por nome, classe, raça ou origem e filtre por livro, tipo ou ativação. Abra o verbete para consultar efeitos, pré-requisitos e referência antes de adicionar à ficha. Em **Combate → Usar habilidade**, revise o efeito e o custo antes de confirmar o desconto de PV ou PM. Para custos variáveis ou condicionais, informe os valores da opção usada.

## Regras da casa

Em **Home → Regras da casa → Nova regra da casa**, escolha Poder, Habilidade, Magia, Item, Divindade ou Origem. Os campos mudam conforme o tipo e o subtipo. Por exemplo, para um poder de classe, selecione **De classe** e escolha a classe. Também é possível informar um nome personalizado na busca. Divindades e origens criadas aqui aparecem nas opções de vínculo de poderes e habilidades.

Use o campo **Tag** para organizar as regras e pesquise com ou sem `#`. Toque em uma regra salva para editá-la ou excluí-la. As regras ficam no aparelho. Na primeira tela de **Criar personagem**, marque **Usar regras da casa** e toque em **Escolher regras da casa**. Origem e divindade substituem as respectivas escolhas. Poderes, habilidades, magias e itens entram como extras, sem custo inicial nem consumo das escolhas normais. Combine os requisitos e efeitos descritos em texto livre com o mestre.

As regras escolhidas ficam copiadas na ficha. Alterar o cadastro depois não muda os personagens existentes. O mestre vê um aviso e a lista das regras em **Fichas dos Jogadores** quando o jogador compartilha uma ficha que usa regras da casa.

## Builds de personagem

Na **Home → Builds**, abra a build de exemplo, crie um roteiro ou importe o conteúdo compartilhado por outro jogador. As builds salvas ficam neste aparelho. **Usar build** cria a ficha no nível 1 com atributos, perícias treinadas e os registros iniciais reconhecidos nos catálogos. Para raças com escolhas, a ficha preenche opções iniciais que podem ser ajustadas no editor do personagem.

Use **Subir de nível** na Home da ficha para consultar os poderes, magias, equipamentos e notas previstos no roteiro. Cada personagem guarda a versão da build escolhida na criação.

## Gerador de ameaças

Em **Home → Bestiário → +**, crie um monstro ou NPC pelas etapas de informações gerais, atributos e perícias, ataques, habilidades, magias, tesouro e equipamentos, e resumo. O gerador usa as tabelas de deslocamento e parâmetros por ND e papel do *Manual de Criação de Ameaças* de Ameaças de Arton. Os valores sugeridos podem ser ajustados. A ficha final guarda ataques, condições, habilidades, magias e rolagens, e é salva no Bestiário do aparelho.

## Área do mestre

Quem cria a campanha é o mestre. Abra **Campanhas → sua campanha → Fichas dos Jogadores**, informe o nome de usuário e toque em **Enviar convite**. Só o mestre pode convidar participantes e consultar as fichas compartilhadas nessa campanha. Use o botão de atualizar para ver os últimos dados recebidos.

Na conta convidada, abra **Campanhas → Convites e participações**. Aceite e selecione uma ficha local para compartilhar ou recuse o convite. A ficha inclui as anotações do personagem. A foto e o histórico de rolagens ficam no aparelho. As edições são enviadas ao servidor automaticamente enquanto houver conexão. Para reenviar ou substituir a ficha, toque em **Atualizar ou trocar ficha**. Sair da campanha encerra o compartilhamento e remove a cópia do servidor nessa campanha.

O servidor guarda convites, participações e uma versão para leitura de cada ficha compartilhada. O material de preparação do mestre permanece privado no aparelho dele. A participação em uma campanha não transfere a ficha editável para outro aparelho.

Em **Home → Campanhas**, crie ou abra uma campanha. A Home da campanha reúne monstros, mapas, NPCs e biblioteca. Adicione criaturas do Bestiário, crie NPCs simples ou use o Gerador de Ameaças. Mapas, livros e outros materiais podem ser importados do aparelho em PDF e abertos pelo menu de arquivos do sistema.

Em **Combate**, cada criatura adicionada tem seus próprios PV e PM, inclusive quando o encontro usa várias cópias do mesmo monstro. Abra as ações da criatura para rolar ataques e usar habilidades e magias. **Anotações** guarda os apontamentos do mestre. **Consulta rápida** encontra por nome ameaças, NPCs e PDFs cadastrados no aparelho e permite adicioná-los à campanha.

Na lista de campanhas, toque na estrela para favoritar ou em **Usar como modelo** para copiar a preparação e começar um novo encontro.

O lápis no cartão **Área do Mestre** edita os dados e a foto da campanha. **Roteiro da aventura** organiza ganchos, cenas, viagens, perigos e desfechos. Os geradores na Home criam itens mágicos, itens superiores e recompensas por ND. Os resultados podem ser guardados na campanha para consulta durante a mesa.

## Rodar no celular

Você precisa do Docker Desktop em execução, com contêineres Linux, e de um celular na mesma rede local do computador. Na raiz do projeto, execute:

```sh
docker compose up --build
```

O Compose inicia PostgreSQL, Django e Expo. Aguarde o Metro apresentar o QR code.

1. **Android** — instale o [Expo Go para o SDK 58](https://expo.dev/go?sdkVersion=58&platform=android&device=true) e leia o QR code pelo Expo Go.
2. **iPhone** — use um Expo Go compatível com o SDK 58. Em outro terminal, rode `docker compose exec mobile npx expo login --no-browser` e entre com a mesma conta usada no Expo Go. Depois, leia o QR code pela Câmera. O login padrão pelo navegador tenta retornar para uma porta temporária do contêiner. O modo `--no-browser` faz o login no terminal.

O arquivo local `.env` foi configurado para o IPv4 atual deste computador. Em outro computador ou se o IP mudar, use o [modelo de configuração](.env.example) e preencha `EXPO_LAN_IP` com o IPv4 da interface de rede ativa. No Windows, consulte `ipconfig`. Após alterar o valor, execute novamente o comando de subida. O Metro usa a porta TCP 8081 na rede local. Se o QR code não aparecer, use o endereço `exp://IP_DO_COMPUTADOR:8081` no Android ou abra-o pelo QR code correspondente no iPhone. Se houver bloqueio de conexão, verifique o acesso à porta 8081 no firewall da rede privada.

Durante o teste, o aplicativo é aberto dentro do Expo Go. O ícone na tela inicial do sistema aparece ao instalar uma build própria do Rubi20.

## Conta

Em **Home → Conta**, entre com nome de usuário e senha ou escolha **Criar conta**. O cadastro inicia a sessão com perfil de usuário. O perfil de administrador corresponde a `is_staff` no Django. Para criar um administrador local, execute `docker compose exec api python manage.py createsuperuser` e siga as instruções no terminal.

As contas ficam no PostgreSQL. Personagens, Campanhas e Builds exigem uma sessão válida ao abrir. Depois de entrar ou criar uma conta, o app abre a seção escolhida. Fichas, campanhas, builds e seus favoritos ficam separados pelo ID da conta neste aparelho, sem sincronização entre dispositivos. Dados antigos sem dono permanecem no armazenamento original e não são exibidos. O Bestiário e as Regras da casa continuam públicos no aparelho. Para testar no Expo Go, use uma rede privada e uma senha exclusiva de teste. A API local usa HTTP na porta 8000 do endereço definido em `EXPO_LAN_IP`.

## Feedback

Em **Home → Enviar feedback**, entre na conta para enviar uma mensagem de até 3.000 caracteres. Em **Meus feedbacks**, consulte suas mensagens e as respostas da administração. Toque no ícone de atualizar para buscar novas respostas.

Na mesma tela, administradores podem abrir **Pendentes** ou **Todos** para consultar os envios e o nome de usuário de cada autor. Toque em **Responder** para enviar uma resposta ao autor. Cada feedback aceita uma resposta.

## Serviços

- `mobile/` contém a tela inicial em React Native, Expo e TypeScript.
- `backend/` contém Django 5.2 LTS em Python 3.13. O contêiner aplica as migrações ao iniciar.
- PostgreSQL 17 guarda os dados em um volume do Docker. O endpoint [de verificação da API](http://127.0.0.1:8000/api/health/) verifica a conexão com o banco e retorna `{"status":"ok"}` quando disponível. A tela inicial abre independentemente da API.

Para parar o ambiente, use `docker compose down`. Para verificar os tipos do aplicativo com os serviços em execução, use `docker compose exec mobile npm run typecheck`.

## Referência visual

O ícone interpreta os Rubis da Virtude mencionados no trecho sobre Sszzaas do Livro Básico de Tormenta20. A arte usa uma gema carmesim, um círculo dourado alusivo ao Panteão e um fundo violeta. [Tormenta20, edição Jogo do Ano](https://jamboeditora.com.br/wp-content/uploads/2024/12/Tormenta20-Edicao-Jogo-do-Ano-v1.3.pdf)
