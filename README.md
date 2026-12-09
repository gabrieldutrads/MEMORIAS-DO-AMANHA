# Memórias do Amanhã
HTML, CSS e JavaScript puro. Sem build. Para testar: `python -m http.server 8000` na pasta e abra http://localhost:8000. O modo local usa IndexedDB, não sincroniza e não protege cápsulas de inspeção.

## Supabase e Vercel
1. Crie um projeto Supabase novo e execute schema.sql no SQL Editor.
2. Crie as duas contas em Authentication > Users e adicione seus UUIDs à tabela public.members pelo SQL Editor: `insert into public.members(user_id) values ('UUID-DA-CONTA-1'), ('UUID-DA-CONTA-2');` substituindo pelos UUIDs reais.
3. Preencha config.js com URL e chave pública anon/publishable; nunca service_role. Configure a URL final e redirect permitido no Auth. O login usa link por e-mail.
4. Antes de publicar, proteja o acesso ao próprio site estático (por exemplo, hospedagem com autenticação de acesso), pois as dez fotos iniciais e o texto estão nos arquivos públicos do projeto e o login Supabase NÃO os protege. Alternativamente, migre as fotos iniciais e o texto para tabelas/storage privados e retire-os dos arquivos estáticos. Não publique material pessoal sem autorização. A integração cloud protege os novos uploads e cartas por RLS; teste com as duas contas e uma terceira não autorizada antes de publicar.
5. Na Vercel, importe o projeto com preset Other, sem build, output na raiz. Não coloque segredos no repositório.

As datas das cápsulas são escolhidas pela autora. A música abre uma busca oficial do Spotify; não inclui arquivo de áudio. As fotos originais têm legendas ilustrativas, não datas inventadas. O SQL e login remoto não foram testados contra um projeto real. Dados locais não migram automaticamente.

## Álbum 3.0
Folhear com StPageFlip (arquivo local, licença MIT). Se você já executou o schema.sql antigo, execute só a última linha (política memory_update).
