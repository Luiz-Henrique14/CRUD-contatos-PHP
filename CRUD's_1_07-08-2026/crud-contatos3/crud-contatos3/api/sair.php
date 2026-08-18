<?php
session_start();
 
session_unset(); // Limpa todas as variáveis de sessão
session_destroy(); // Destroi a sessão

header('Content-Type: application/json; charset=utf-8');
echo json_encode(['sucesso' => true, 'mensagem' => 'Logout realizado com sucesso']);

?>