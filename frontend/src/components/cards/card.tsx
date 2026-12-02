import './card.css';

interface CardProps {
    price: number;
    title: string;
    image: string;
}

//Caixa dos elementos que irão para cada item do cardápio 
export function Card({ price, title, image }: CardProps) {
    return (
    <section className="card_image">
        <img src={image} alt={title} />
        <h2>{title}</h2>
        <p><b>Valor:</b> R$ {price.toFixed(2)}</p>
        <p>Descrição do prato</p>
    </section>
    )    
}