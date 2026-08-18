// URL base da nossa API PHP 
// Todos os pedidos serao enviados para este endereco 
const API_URL = 'http://localhost/pw3/crud-contatos3/api/contatos.php'; 
  
// Array que guarda todos os contatos carregados do banco 
// Usado para filtrar sem precisar consultar o banco a cada busca 
let todosContatos = []; 


async function carregarContatos() {
    try {
        const resposta = await fetch(API_URL);
        const dados = await resposta.json();

        // NOVA PARTE: Verifica se o PHP bloqueou o acesso
        if (dados.nao_autorizado) {
            // Se bloqueou, redireciona o usuário para a tela de login imediatamente
            window.location.href = 'login.html';
            return; // Para a execução do script aqui
        }

        if (dados.sucesso) {
            todosContatos = dados.dados;
            exibirContatos(todosContatos);
        }
    } catch (erro) {
        console.error('Erro ao carregar contatos:', erro);
        document.getElementById('lista-contatos').innerHTML = 
            '<p class="sem-contatos">Erro ao conectar com o servidor.</p>';
    }
}
  
// Gera o HTML dos cards de contato e insere na pagina 
function exibirContatos(contatos) { 
    const container = document.getElementById('lista-contatos'); 
  
    // Se nao houver contatos, mostra mensagem 
    if (contatos.length === 0) { 
        container.innerHTML = '<p class="sem-contatos">Nenhum contato encontrado.</p>'; 
        return; 
    } 
  
    // map: transforma cada contato em um bloco de HTML 
    // join: junta os blocos em uma unica string 
    container.innerHTML = contatos.map(c => ` 
        <div class="contato-card" id="card-${c.id}"> 
            <div class="contato-info"> 
                <h3>${c.nome}</h3> 
                <p>${c.email} ${c.telefone ? '| ' + c.telefone : ''}</p> 
            </div> 
 <div class="contato-acoes"> 
                <button class="btn-editar" 
                        onclick="preencherFormulario(${c.id})"> 
                    Editar 
                </button> 
                <button class="btn-deletar" 
                        onclick="deletarContato(${c.id}, '${c.nome}')"> 
                    Deletar 
                </button> 
            </div> 
        </div> 
    `).join(''); 
}

// Chamada a cada tecla digitada no campo de busca (oninput no HTML) 
function filtrarContatos() { 
    // .value: pega o texto do input | .toLowerCase(): converte para minusculas 
    const busca = document.getElementById('busca').value.toLowerCase(); 
  
    // filter: cria um novo array com apenas os contatos que passam no teste 
    const filtrados = todosContatos.filter(c => 
        c.nome.toLowerCase().includes(busca) || 
        c.email.toLowerCase().includes(busca) 
    ); 
  
    exibirContatos(filtrados); 
} 

// Salva o contato: cria novo se sem ID, atualiza se tiver ID 
async function salvarContato() { 
    // Captura os valores dos campos
     const id       = document.getElementById('contato-id').value; 
    const nome     = document.getElementById('nome').value.trim(); 
    const email    = document.getElementById('email').value.trim(); 
    const telefone = document.getElementById('telefone').value.trim(); 
  
    // Validacao no frontend (antes de enviar ao servidor) 
    if (!nome || !email) { 
        alert('Por favor, preencha nome e email!'); 
        return; 
    } 
  
    // Monta o objeto com os dados do contato 
    const contato = { nome, email, telefone }; 
  
    // Se tiver ID, e uma edicao; se nao, e criacao 
    if (id) contato.id = parseInt(id); 
  
    try { 
        const resposta = await fetch(API_URL, { 
            method:  id ? 'PUT' : 'POST', // PUT para atualizar, POST para criar 
            headers: { 'Content-Type': 'application/json' }, 
            // JSON.stringify: converte o objeto JS para texto JSON 
            body:    JSON.stringify(contato) 
        }); 
  
        const dados = await resposta.json(); 
  
        if (dados.sucesso) { 
            alert(dados.mensagem); 
            limparFormulario();   // limpa os campos 
            carregarContatos();   // recarrega a lista 
        } else { 
            alert('Erro: ' + dados.mensagem); 
 } 
    } catch (erro) { 
        alert('Erro de comunicacao com o servidor.'); 
        console.error(erro); 
    } 
}

// Preenche o formulario com os dados do contato a editar 
function preencherFormulario(id) { 
    // find: encontra o primeiro contato com o ID correspondente 
    const contato = todosContatos.find(c => c.id == id); 
    if (!contato) return; 
  
    // Preenche cada campo com os dados do contato 
    document.getElementById('contato-id').value = contato.id; 
    document.getElementById('nome').value       = contato.nome; 
    document.getElementById('email').value      = contato.email; 
    document.getElementById('telefone').value   = contato.telefone || ''; 
  
    // Atualiza o titulo do formulario 
    document.getElementById('titulo-form').textContent = 'Editar Contato'; 
  
    // Rola a pagina para o formulario (em celulares isso e util) 
    document.querySelector('.formulario').scrollIntoView({ behavior: 'smooth' }); 
} 
  
// Remove um contato apos confirmacao do usuario 
async function deletarContato(id, nome) { 
    // confirm: exibe uma caixa de confirmacao 
    // Retorna true se o usuario clicou em 'OK' 
    if (!confirm(`Tem certeza que deseja remover '${nome}'?`)) return;
     try { 
        const resposta = await fetch(`${API_URL}?id=${id}`, { 
            method: 'DELETE' 
        }); 
  
        const dados = await resposta.json(); 
  
        if (dados.sucesso) { 
            alert(dados.mensagem); 
            carregarContatos(); 
        } else { 
            alert('Erro: ' + dados.mensagem); 
        } 
    } catch (erro) { 
        alert('Erro de comunicacao com o servidor.'); 
    } 
} 
  
// Limpa todos os campos e reseta o formulario 
function limparFormulario() { 
    document.getElementById('contato-id').value = ''; 
    document.getElementById('nome').value       = ''; 
    document.getElementById('email').value      = ''; 
    document.getElementById('telefone').value   = ''; 
    document.getElementById('titulo-form').textContent = 'Novo Contato'; 
} 
  
  async function sair() {
    try {
        // 1. Pede para o servidor encerrar a sessão
        await fetch('http://localhost/pw3/crud-contatos3/api/sair.php');

        // 2. Só depois de encerrar, volta para o login
        window.location.href = 'login.html';
    } catch (erro) {
        // Se der erro na rede, mesmo assim manda para o login
        // (melhor dar um aviso aqui, mas em atividade simples pode redirecionar)
        console.error('Erro ao sair:', erro);
        window.location.href = 'login.html';
    }
}



// Executa ao carregar a pagina (equivale ao 'onload' do HTML) 
// DOMContentLoaded: dispara quando todo o HTML foi carregado 
document.addEventListener('DOMContentLoaded', carregarContatos); 