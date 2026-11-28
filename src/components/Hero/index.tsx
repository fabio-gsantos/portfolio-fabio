export const Hero = () => {
    return (
        <section className="mt-30 container mx-auto px-4 py-12 max-w-full border-b border-gray-200">
            <div className="">
                <div className="flex flex-col gap-3 mb-10">
                    <span className="w-fit rounded-full border border-border px-4 py-1.5 text-xs font-medium mb-10">Disponível para Projetos</span>
                    <h1 className="font-sans text-5xl font-semibold leading-[0.95] tracking-tight text-foreground md:text-7xl">Desenvolvedor <span className="font-serif italic">Front-end</span></h1>
                    <p className="max-w-md text-lg leading-relaxed text-muted-foreground">Crio interfaces digitais rápidas, acessíveis e com atenção ao detalhes.</p>
                </div>
                <div className="flex gap-5 mb-10">
                    <button className="cursor-pointer inline-flex items-center justify-center rounded-full bg-black text-white px-8 py-3 text-sm font-semibold hover:bg-gray-800 transition-colors">Ver Projetos</button>
                    <button className="cursor-pointer inline-flex items-center justify-center rounded-full border border-border bg-card px-8 py-3 text-sm font-semibold hover:text-white transition-colors hover:bg-black">Entre em Contato</button>
                </div>
            </div>
        </section>
    )
}