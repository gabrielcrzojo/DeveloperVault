![Logo de Vercel|24x24](../View/assets/icons/vercel.svg) [Documentação oficial](https://vercel.com/docs)

A Vercel é uma plataforma de nuvem utilizada para hospedar, publicar e distribuir aplicações web de forma simplificada. Permite realizar deploys automáticos a partir de repositórios Git, integrando-se a tecnologias como Next.js, React e Vue. Oferece recursos como CDN global, funções serverless, pré-visualização de alterações, HTTPS e domínios personalizados. Seu principal objetivo é automatizar a publicação e facilitar o gerenciamento de aplicações, reduzindo a necessidade de configurar servidores manualmente.

![A publicação transforma código em uma implantação com recursos de distribuição e execução.](../View/assets/notes/Tools/vercel.png)

*A publicação transforma código em uma implantação com recursos de distribuição e execução.*

## Separar ambientes

| Ambiente | Uso |
| --- | --- |
| Desenvolvimento | Editar e testar localmente |
| Preview | Revisar uma alteração em uma implantação própria |
| Produção | Atender o público da aplicação |

## Fluxo de verificação

Depois do build, abra uma rota pública e uma rota que use dados. Confira imagens, caminhos, variáveis de ambiente e comportamento em atualização direta da página. Sucesso no build não comprova que todas as integrações estejam configuradas.

## Cuidados

Variáveis de cliente podem aparecer no código entregue ao navegador; credenciais privadas devem ficar no servidor. Serviços externos também precisam permitir o ambiente correto, incluindo URLs de retorno de autenticação.

> **Operação:** acompanhe logs e falhas após o deploy. Registre a versão publicada e tenha uma estratégia para retornar a uma implantação anterior, considerando também mudanças de banco e contratos.

Limites de execução, recursos e preços dependem do produto e plano utilizados; consulte a documentação ao configurar o ambiente.

[[Tools]]
