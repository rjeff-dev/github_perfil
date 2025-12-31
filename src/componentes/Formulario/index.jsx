import { useState, useEffect } from "react";

const Formulario = () => {
    const [materiaA, setMateriaA] = useState(0);
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState('');

    useEffect(() => {
        console.log("O COMPONENTE INICIOU");

        return () => {
            console.log("O componente foi finalizado")
        }
    }, []);


    useEffect(() => {
        console.log("O estado nome mudou");
    }, [ nome ]);

    useEffect(() => {
        console.log("A materia A mudou para:" + materiaA);
        console.log("A materia B mudou para:" + materiaB);
        console.log("A materia C mudou para:" + materiaC);
    }, [materiaA, materiaB, materiaC])


    const alteraNome = (evento) => {
        setNome(evento.target.value);
    }


    const resultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if(media >= 7){
            return (
                <p>
                    Olá {nome}, você foi aprovado!
                </p>
            )
        } else{
            return ( 
                <p> Olá {nome}, você foi reprovado!</p>
            )
        }
    }

    return(
        <form>
            <ul>
                {[1, 2, 3, 4, 5].map(item => (
                    <li key={item}>{item}</li>
                ))}
            </ul>

            <input type="text" placeholder="Nome do aluno:" onChange={alteraNome}/>
            <input min={0} max={10} type="number" placeholder="Nota da Materia A:" onChange={({target}) => setMateriaA(Number(target.value) || 0)} />
            <input min={0} max={10} type="number" placeholder="Nota da Materia B:" onChange={evento => setMateriaB(Number(evento.target.value) || 0)} />
            <input min={0} max={10} type="number" placeholder="Nota da Materia C:" onChange={evento => setMateriaC(Number(evento.target.value) || 0)} />
            {resultado()}
        </form>
    );
};

export default Formulario;