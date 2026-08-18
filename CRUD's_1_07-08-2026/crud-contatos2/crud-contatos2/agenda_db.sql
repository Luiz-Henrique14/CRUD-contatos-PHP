-- Cria o banco de dados 
CREATE DATABASE IF NOT EXISTS db_agenda 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci; 
  -- Seleciona o banco para usar 
USE db_agenda; 
  -- Cria a tabela de contatos 
CREATE TABLE IF NOT EXISTS tbl_contatos ( 
  id        INT AUTO_INCREMENT PRIMARY KEY, 
  nome      VARCHAR(100) NOT NULL, 
  email     VARCHAR(150) NOT NULL UNIQUE, 
  telefone  VARCHAR(20), 
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
);

INSERT INTO db_agenda.tbl_contatos (nome, email, telefone) VALUES 
  ('Ana Souza',    'ana@email.com',    '(11) 91234-5678'), 
  ('Bruno Lima',   'bruno@email.com',  '(21) 98765-4321'), 
  ('Carla Mendes', 'carla@email.com',  '(31) 97654-3210');