package com.example.cardapio_leia_padoca.backery;

import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;

/**
 * Backery
 * 
 * Entidade que representa a padaria, com seus atributos e métodos.
 * 
 * Entity que será mapeada para a tabela "backery" no banco de dados.
 * 
 * O Entity é uma classe que representa uma tabela no banco de dados, 
 * e cada instância da classe representa uma linha na tabela.
 * 
 */

/** Lombok Runtime -->  biblioteca Java que gera código repetitivo automaticamente em tempo de compilação, 
 * por meio de anotações. Em vez de escrever getters, setters, construtores e outros métodos à mão, 
 * você só anota a classe:*/
@Table(name = "backerys")
@Entity(name = "backerys")
@Getter /* @Getter --> Gera métodos getter para todos os atributos */
@NoArgsConstructor /* @NoArgsConstructor --> Gera construtor sem parâmetros */
@AllArgsConstructor /* @AllArgsConstructor --> Gera construtor com todos os parâmetros */
@EqualsAndHashCode(of = "id") /* @EqualsAndHashCode --> Gera métodos equals e hashCode baseados no atributo "id" */
public class Backery {
    /* colunas */

    @Id /* Primary Key */
    @GeneratedValue(strategy = GenerationType.IDENTITY) 
    /* Geração automática do ID */
    /* Mais seguro usar o UUID --> UUID significa Universally Unique Identifier (Identificador Único Universal). É um código 
    /* de 128 bits, geralmente escrito como 36 caracteres em hexadecimal, usado para identificar algo de forma única, sem precisar */ 
    /*de um banco de dados central para controlar a numeração.  */
  
    private Long id; /* ID da padaria */

    private String title; /* Nome da padaria */

    private String image; /* Imagens da padaria */

    private Integer price; /* Preço da padaria */

    /* Backery --> Construtor que recebe um BackeryRequestDTO e inicializa os atributos da entidade */
    public Backery(BackeryRequestDTO data) {
        this.title = data.title();
        this.image = data.image();
        this.price = data.price();
    }
}