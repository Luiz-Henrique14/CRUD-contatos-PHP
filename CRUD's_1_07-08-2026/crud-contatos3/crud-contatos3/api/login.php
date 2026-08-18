<?php
// Inicia a sessão no PHP para "lembrar" que o usuário está logado
session_start();

// Configurações de cabeçalho idênticas ao contatos.php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

require_once 'config.php';

$corpo = json_decode(file_get_contents('php://input'), true);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    global $conexao;
    
    // Captura os dados enviados ou deixa vazio caso não existam
    $email = $corpo['email'] ?? '';
    $senha = $corpo['senha'] ?? '';

    // Prepared Statement para evitar SQL Injection no Login
    $stmt = $conexao->prepare('SELECT id FROM db_agenda.tbl_contatos contatos
        WHERE contatos.email = ? AND contatos.senha = ?');
    $stmt->bind_param('ss', $email, $senha);
    $stmt->execute();
    
    // Pega o resultado da consulta
    $resultado = $stmt->get_result();

    // Se encontrou 1 registro, o login é válido
    if ($resultado->num_rows > 0) {
        // Cria uma variável de sessão afirmando que o usuário está autorizado
        $_SESSION['logado'] = true;
        echo json_encode(['sucesso' => true, 'mensagem' => 'Acesso liberado']);
    } else {
        echo json_encode(['sucesso' => false, 'mensagem' => 'Usuário ou senha incorretos']);
    }
}


?>