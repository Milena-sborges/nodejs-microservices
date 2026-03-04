

Este projeto consiste em uma arquitetura de microsserviços desenvolvida para o controle de pedidos e clientes, utilizando tecnologias modernas de backend.

🏗️ Arquitetura do Sistema

O sistema é dividido em serviços independentes que se comunicam via HTTP:

Cliente Service (Porta 3001): Responsável pelo CRUD de clientes e armazenamento no banco cliente_db.

Pedido Service (Porta 3002): Responsável pela gestão de pedidos no banco pedido_db. Antes de criar um pedido, ele consulta o serviço de clientes para validar a existência do clienteId.

Produto Service (Porta 3003): (Em expansão) Gerencia o catálogo de produtos no banco produto_db.

🛠️ Tecnologias Utilizadas

Node.js (Ambiente de execução)

Express (Framework Web)

Sequelize (ORM para MySQL)

MySQL (Banco de dados relacional)

Dotenv (Gerenciamento de variáveis de ambiente)

Fetch API (Comunicação entre serviços)

🏁 Como Rodar o Projeto

Clone o repositório:

git clone [https://github.com/Milena-sborges/nodejs-microservices.git](https://github.com/Milena-sborges/nodejs-microservices.git)


Configure o Banco de Dados:

Crie as databases cliente_db, pedido_db e produto_db no seu MySQL.

Configure as senhas nos arquivos .env dentro de cada pasta.

Instale as dependências:
Entre em cada pasta (cliente-service, pedido-service, etc) e rode:

npm install


Inicie os serviços:
Em terminais separados, rode o comando abaixo dentro de cada pasta:

npm start


Desenvolvido por Milena Souza como parte de estudos sobre sistemas distribuídos e Node.js.