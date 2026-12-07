import { useState } from "react";
import { useBackeryDataMutate } from "../../../hooks/useBackeryDataMutate";

interface InputProps {
    label: string,
    value: string | number,
    updateValue: (value: any) => void
}

const Input = ({ label, value, updateValue }: InputProps) => {
    return (
        <>
            <label>{label}</label>
            <input value={value} onChange={event => updateValue(event.target.value)}></input>
        </>
    )
}

export function CreateModal() {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const { mutate } = useBackeryDataMutate(); 

    return (
        <main className="modal-overlay">
            <section className="modal-body">
                    <h2>Cadastre um novo item no cardápio</h2>
                    <form className="input-caixa">
                        <Input label="title" value={title} updateValue={setTitle} />
                        <Input label="price" value={price} updateValue={value=>setPrice(Number(value))} />
                        <Input label="image" value={image} updateValue={setImage} />
                    </form>
            </section>
        </main>
    )
}