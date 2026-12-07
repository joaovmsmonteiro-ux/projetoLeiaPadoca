/** import axios, { type AxiosPromise } from "axios"; -->  mporta a biblioteca Axios (para fazer requisições HTTP)
 *  e o tipo AxiosPromise (para tipar as respostas dessas requisições)*/
import axios, { type AxiosPromise } from "axios";

/** import type { BackeryData } from "../interface/BackeryData"; -->  Essa linha importa apenas a tipagem TypeScript 
 * BackeryData de um arquivo localizado na pasta interface um nível acima, sem gerar código no JavaScript final.*/
import type { BackeryData } from "../interface/BackeryData";

// import { useMutation, useQueryClient } from "@tanstack/react-query";
// --> importa duas ferramentas da biblioteca @tanstack/react-query (React Query).
//
// - import: traz código de outro módulo para dentro deste arquivo.
//
// - { useMutation, useQueryClient }: as chaves indicam "named imports" (importações nomeadas).
//   Cada nome dentro delas é uma função específica exportada pela biblioteca, e só essas duas são trazidas.
//
//   - useMutation --> hook usado para ações que ALTERAM dados no servidor (POST, PUT, DELETE).
//     Diferente do useQuery (que só lê e roda sozinho), a mutação só executa quando você chama mutate().
//     Neste projeto, serve para cadastrar um item novo no cardápio.
//
//   - useQueryClient --> hook que devolve o "gerenciador" do React Query (o mesmo QueryClient criado no main.tsx).
//     Com ele você acessa o cache de consultas, por exemplo para chamar invalidateQueries
//     e forçar a lista do cardápio a ser buscada de novo depois de um cadastro.
//
// - from "@tanstack/react-query": nome do pacote de onde vêm as funções. É o pacote instalado com
//   npm install @tanstack/react-query e listado nas dependencies do package.json.
import { useMutation, useQueryClient } from "@tanstack/react-query";

/**const API_URL = "https://localhost:8080"; --> Essa linha cria uma constante chamada API_URL com o endereço local 
 * seguro https://localhost:8080 para centralizar onde a aplicação enviará suas requisições de rede em desenvolvimento. */
const API_URL = "http://localhost:8080";

// PostData --> função assíncrona que envia (POST) um novo item para o backend.
// - async: indica que a função trabalha com operações que demoram (requisição de rede) e devolve uma Promise.
// - (data: BackeryData): recebe um objeto no formato da interface BackeryData (title, price, image).
// - AxiosPromise<any>: tipo do retorno, uma promessa com a resposta HTTP do axios.
//   O "any" significa que o corpo da resposta não está tipado.
const PostData = async (data: BackeryData): AxiosPromise<any> => {
    // axios.post(url, corpo) --> faz uma requisição HTTP POST.
    // - API_URL + '/backery': monta o endereço final, http://localhost:8080/backery
    // - data: vai no corpo da requisição, convertido automaticamente em JSON pelo axios.
    const response = axios.post(API_URL + '/backery', data);
    // Devolve a promessa da resposta para quem chamou a função (o useMutation).
    return response;
}

// useBackeryDataMutate --> hook personalizado (nome começa com "use") que encapsula a lógica de CADASTRAR um item.
// O componente que usar este hook só precisa chamar mutate(...) para enviar os dados.
export function useBackeryDataMutate() {
        // useQueryClient() --> pega o "gerenciador" do React Query (o mesmo criado no main.tsx com new QueryClient()).
        // Ele guarda o cache de todas as consultas e permite mexer nele.
        const queryClient = useQueryClient();  

        // useMutation --> hook do React Query para ações que ALTERAM dados no servidor (POST, PUT, DELETE).
        // Diferente do useQuery, que só LÊ, ele não roda sozinho: só executa quando você chama mutate().
        const mutate = useMutation({
            // mutationFn --> a função que será executada quando mutate(dados) for chamado.
            // Aqui é o PostData, e o objeto que você passar no mutate vai como parâmetro "data".
            mutationFn: PostData,
            // retry: 2 --> se a requisição falhar, o React Query tenta de novo até 2 vezes antes de desistir.           
            retry: 2,
            // onSuccess --> função executada automaticamente quando o POST termina com sucesso.
            onSuccess: () => {
                // invalidateQueries --> marca como "desatualizada" a consulta com a chave ['backeryData']
                // (a mesma do useBackeryData, que lista o cardápio).
                // Ao ser invalidada, o React Query refaz o GET sozinho, e o card novo
                // aparece na tela sem precisar recarregar a página.
                queryClient.invalidateQueries({ queryKey: ['backeryData'] });
            }
        });
        
        // Devolve o objeto da mutação. Nele ficam, entre outras coisas:
        // - mutate(dados): dispara o POST
        // - isPending: true enquanto a requisição está em andamento
        // - isSuccess / isError: indicam se deu certo ou errado
        return mutate;
}