/** import axios, { type AxiosPromise } from "axios"; -->  mporta a biblioteca Axios (para fazer requisições HTTP)
 *  e o tipo AxiosPromise (para tipar as respostas dessas requisições)*/
import axios, { type AxiosPromise } from "axios";

/** import type { BackeryData } from "../interface/BackeryData"; -->  Essa linha importa apenas a tipagem TypeScript 
 * BackeryData de um arquivo localizado na pasta interface um nível acima, sem gerar código no JavaScript final.*/
import type { BackeryData } from "../interface/BackeryData";

/**import { useQuery } from "@tanstack/react-query"; --> Essa linha importa o hook useQuery da biblioteca 
 * @tanstack/react-query, usado para buscar, colocar em cache e sincronizar dados assíncronos em aplicações React. 
 * 
 * hook --> No React, um hook é uma função especial (iniciada com use) que permite usar recursos como estado, ciclo de vida e 
 * reutilização de lógica diretamente dentro de componentes funcionais. */
import { useQuery } from "@tanstack/react-query";

/**const API_URL = "https://localhost:8080"; --> Essa linha cria uma constante chamada API_URL com o endereço local 
 * seguro https://localhost:8080 para centralizar onde a aplicação enviará suas requisições de rede em desenvolvimento. */
const API_URL = "http://localhost:8080";

/**const fetchData = async (): AxiosPromise<BackeryData[]> => {const response = axios.get(API_URL + 'backery');} --> Essa função assíncrona 
 * fetchData faz uma requisição HTTP GET para o endereço API_URL + 'backery' usando o axios e retorna uma promessa tipada 
 * com AxiosPromise<BackeryData[]> contendo a lista de dados de BackeryData. 
 * 
 * Axios --> É uma biblioteca JavaScript/TypeScript popular usada para fazer requisições HTTP (como GET, POST, PUT e DELETE) a APIs e 
 * servidores de forma simples e baseada em promises.*/
const fetchData = async (): AxiosPromise<BackeryData[]> => {
    const response = axios.get(API_URL + '/backery');
    return response;
}

/**export function useBackeryData() {const query = useQuery({queryFn: fetchData, queryKey: ['backeryData'], retry: 2});
 * return{...query, data: query.data?.data} --> Esse hook customizado useBackeryData executa e gerencia a consulta de dados 
 * via useQuery (com chave ['backeryData'], até 2 tentativas em caso de falha usando fetchData) e retorna o estado da consulta 
 * expondo diretamente query.data?.data como data.
 * 
 * return{...query, data: query.data?.data} --> Esse retorno espalha todas as propriedades de estado e controle da consulta 
 * (...query, como isLoading e error) em um novo objeto, mas sobrescreve a propriedade data para entregar diretamente o conteúdo 
 * útil da resposta do Axios (query.data?.data) em vez do objeto HTTP completo.*/
export function useBackeryData() {
        const query = useQuery({
            queryFn: fetchData,
            queryKey: ['backeryData'],
            retry: 2
        });
    
        return{
            ...query,
            data: query.data?.data
    }
}