package com.example.cardapio_leia_padoca.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.cardapio_leia_padoca.backery.Backery;
import com.example.cardapio_leia_padoca.backery.BackeryRepository;
import com.example.cardapio_leia_padoca.backery.BackeryRequestDTO;
import com.example.cardapio_leia_padoca.backery.BackeryResponseDTO;

/* Controlador para gerenciar operações relacionadas à padaria */
@RestController 
/* Defini o endpoint para o controlador de padaria */
@RequestMapping ("/backery")
/* Permite que o frontend acesse o backend */    
@CrossOrigin(origins = "*", allowedHeaders = "*") 

public class BackeryController {
    
/* 
 * BakeryController
 * 
 * Controlador que gerencia as requisições relacionadas à padaria.
 * 
 * O controlador é responsável por receber as requisições HTTP, processá-las e retornar uma resposta.
 * 
 * Ele atua como uma ponte entre o cliente (frontend) e o serviço (backend).
 *
 * 
// * Autowired
 * 
 * Injeta a dependência do repositório. 
 * 
 * Qualquer dependência que seja necessária em uma classe. 
 * 
 * Onde o Spring que irá gerenciar a criação e a injeção da dependência.
 * 
 * É utilizado o @Autowired para injetar a dependência do repositório na classe BakeryController.
 * 
 **/ 
 
    @Autowired  
    private BackeryRepository repository;  
    
    @PostMapping
    /** @PostMapping --> Anotação do Spring (Spring Web / Spring MVC) que mapeia requisições HTTP do tipo POST para um método de um controller.  
    /* O POST normalmente é usado para criar recursos, enviando dados no corpo da requisição (por exemplo, um JSON).*/
    public ResponseEntity<BackeryResponseDTO> saveBackery(@RequestBody BackeryRequestDTO data){
        /* @RequestBody --> Anotação do Spring que mapeia o corpo da requisição HTTP para um parâmetro do método. */
        /* BackeryRequestDTO --> Classe Record que representa os dados da requisição para criar um novo item de padaria. */
        Backery backeryData = new Backery(data);
        /* data --> Dados da requisição para criar um novo item de padaria */
        Backery saved = repository.save(backeryData);
        return ResponseEntity.status(HttpStatus.CREATED).body(new BackeryResponseDTO(saved));
    }

    @DeleteMapping("/{id}")/* Metodo para deletar os itens do cardápio da padaria */

    /* Metodo para publicar os itens no cardápio da padaria */
    public void deleteBackery(@PathVariable Long id) {
        /* @PathVariable --> Anotação do Spring que mapeia uma variável de caminho da URL para um parâmetro do método. */
        repository.deleteById(id);
        return;
    }

    /* Esse metodo é chamado quando o endpoint /backery é acessado */
    @GetMapping 
    /* FoodResponseDTO --> Classe Record que representa a resposta da API para o cliente. */  
    /* DTO --> Data Transfer Object */
    public List<BackeryResponseDTO> getAll() {

        /* Lista da padaria */
        /* List<Backery> backeriesList = repository.findAll() --> Busca todas os itens no banco de dados */
        /* .stream() --> Converte a lista de objetos Backery para uma lista de objetos BackeryResponseDTO */
        /* .map(BackeryResponseDTO::new) --> Converte cada objeto Backery para um objeto BackeryResponseDTO */
        List<BackeryResponseDTO> backeriesList = repository.findAll().stream().map(BackeryResponseDTO::new).toList(); 
        return backeriesList;
    }
}
