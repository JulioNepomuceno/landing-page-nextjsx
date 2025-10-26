interface Servico {
    id: number;
    titulo: string;
    descricao: string;
    imagem: string;
}

const servicos: Servico[] = [

    {
        id: 1,
        titulo: "Desenvolvimento de Sites",
        descricao: "Desenvolvimento de sites personalizados para atender às suas necessidades.",
        imagem: "/img/servico1.png"
    },
    {
        id: 2,
        titulo: "Desenvolvimento de Aplicativos",
        descricao: "Desenvolvimento de aplicativos personalizados para atender às suas necessidades.",
        imagem: "/img/servico2.png"
    },
    {
        id: 3,
        titulo: "Desenvolvimento de Sistemas",
        descricao: "Desenvolvimento de sistemas personalizados para atender às suas necessidades.",
        imagem: "/img/servico3.png"
    }
]

export default servicos;