package com.example.cardapio_leia_padoca.backery;

/* 
 * FoodResponseDTO
 * 
 * Classe Record que representa a resposta com dados estaticos da API para o cliente.
 * 
 * DTO --> Data Transfer Object
 */
public record BackeryResponseDTO(Long id, String title, String image, Integer price) {

    /* Constructor */
    public BackeryResponseDTO(Backery backery) {
        this(backery.getId(), backery.getTitle(), backery.getImage(), backery.getPrice());
    }
}
